# n8n AI Workflow Builder Prompt

Paste the entire text below into n8n's AI workflow builder.

---

Build a webhook-triggered workflow that receives order data, calls the DHL Parcel DE Shipping API (sandbox) to create a shipment and get a tracking number + shipping label, then POSTs the tracking number and label back to my app's API.

## Node 1: Webhook (Trigger)

- Method: POST
- Path: dhl-label-request
- Authentication: None
- Response Mode: "Last Node" so the caller gets a response when done

The incoming JSON body will look like this:

```json
{
  "order_id": "string",
  "invoice_number": "string",
  "package_size": "S or M or L",
  "shipping_name": "string",
  "shipping_address": "string",
  "shipping_city": "string",
  "shipping_postal": "string",
  "shipping_country": "DE",
  "customer_phone": "string",
  "user_email": "string",
  "items_count": 1,
  "total": 13.84
}
```

## Node 2: Code Node — "Build DHL Request"

Run JavaScript. Map the incoming package_size to DHL product and weight:

```javascript
const input = $input.first().json;

// Map package size to DHL weight in grams
const weightMap = {
  'S': 800,   // Kleinpaket, up to 1kg
  'M': 3000,  // Paket, 1-5kg
  'L': 10000  // Paket, 5-20kg
};

// Map package size to dimensions in cm
const dimensionMap = {
  'S': { length: 25, width: 17, height: 10 },
  'M': { length: 35, width: 25, height: 15 },
  'L': { length: 50, width: 35, height: 25 }
};

const size = input.package_size || 'S';
const weight = weightMap[size] || 800;
const dims = dimensionMap[size] || dimensionMap['S'];

// DHL product: V01PAK for Paket (M/L), V62WP for Warenpost/Kleinpaket (S)
const product = size === 'S' ? 'V62WP' : 'V01PAK';

const dhlRequest = {
  profile: "STANDARD_GRUPPENPROFIL",
  shipments: [
    {
      product: product,
      billingNumber: "33333333330102",
      refNo: input.invoice_number || input.order_id,
      shipper: {
        name1: "IGP Piercing",
        addressStreet: "Your Street 1",
        postalCode: "YOUR_POSTAL",
        city: "YOUR_CITY",
        country: "DEU",
        email: "your@email.com"
      },
      consignee: {
        name1: input.shipping_name,
        addressStreet: input.shipping_address,
        postalCode: input.shipping_postal,
        city: input.shipping_city,
        country: input.shipping_country === 'DE' ? 'DEU' : input.shipping_country,
        email: input.user_email,
        phone: input.customer_phone || undefined
      },
      details: {
        dim: {
          uom: "cm",
          height: dims.height,
          length: dims.length,
          width: dims.width
        },
        weight: {
          uom: "g",
          value: weight
        }
      }
    }
  ]
};

return {
  json: {
    dhl_request: dhlRequest,
    order_id: input.order_id,
    invoice_number: input.invoice_number
  }
};
```

IMPORTANT: Replace the shipper name1, addressStreet, postalCode, city with your real company shipping address. Replace billingNumber "33333333330102" with your actual DHL billing number (the sandbox one is fine for testing).

## Node 3: HTTP Request — "Call DHL API"

- Method: POST
- URL: https://api-sandbox.dhl.com/parcel/de/shipping/v2/orders
- Authentication: Use "Generic Credential Type" → "Header Auth"
  - Header Name: dhl-api-key
  - Header Value: YOUR_DHL_SANDBOX_API_KEY
- Additional Headers:
  - Content-Type: application/json
- Body Content Type: JSON
- Body: use expression {{ $json.dhl_request }}
- Options → Full Response: true (we need headers and status)
- On Error: Continue (don't stop on error)

## Node 4: Code Node — "Parse DHL Response"

Run JavaScript. Extract tracking number and label from DHL response:

```javascript
const dhlResponse = $input.first().json;
const prevData = $('Build DHL Request').first().json;

// DHL sandbox response structure
let trackingNumber = '';
let labelData = '';
let error = null;

try {
  // The response body contains the shipments array
  const body = dhlResponse.body || dhlResponse;
  const items = body.items || body.shipments || [];
  
  if (items.length > 0) {
    const shipment = items[0];
    trackingNumber = shipment.shipmentNo || shipment.trackingNumber || '';
    
    // Label can be in shipment.label.b64 (base64) or shipment.label.url
    if (shipment.label) {
      if (shipment.label.b64) {
        labelData = 'data:application/pdf;base64,' + shipment.label.b64;
      } else if (shipment.label.url) {
        labelData = shipment.label.url;
      }
    }
  }
  
  if (!trackingNumber) {
    error = 'No tracking number in DHL response';
  }
} catch (e) {
  error = 'Failed to parse DHL response: ' + e.message;
}

return {
  json: {
    order_id: prevData.order_id,
    invoice_number: prevData.invoice_number,
    tracking_number: trackingNumber,
    dhl_label_url: labelData,
    error: error
  }
};
```

## Node 5: IF Node — "Check Success"

Condition: {{ $json.tracking_number }} is not empty

## Node 6 (True branch): HTTP Request — "Update Order in Base44"

- Method: POST
- URL: https://igp.base44.app/api/apps/698234b86174d40f10a9e619/functions/updateOrderTracking
- Headers:
  - Content-Type: application/json
  - Authorization: Bearer 930137bf3c4e4a4c9ab76ed110f47493
- Body Content Type: JSON
- Body (use JSON):

```json
{
  "order_id": "{{ $json.order_id }}",
  "tracking_number": "{{ $json.tracking_number }}",
  "dhl_label_url": "{{ $json.dhl_label_url }}"
}
```

Do NOT send a "status" field — the mobile dashboard controls the order status flow.

## Node 7 (False branch from IF): Code Node — "Log Error"

```javascript
const data = $input.first().json;
console.log('DHL label generation failed for order:', data.order_id, 'Error:', data.error);
return { json: { success: false, error: data.error, order_id: data.order_id } };
```

## Connections:

Webhook → Build DHL Request → Call DHL API → Parse DHL Response → Check Success
Check Success (true) → Update Order in Base44
Check Success (false) → Log Error

## Summary of what this workflow does:

1. Receives a webhook POST from my frontend when a warehouse worker selects a package size
2. Builds a DHL shipping request with the correct product, weight, dimensions, and shipping address
3. Calls DHL Parcel DE Shipping sandbox API to create a shipment
4. Parses the response to extract tracking number and label PDF (base64)
5. If successful, POSTs the tracking number and label URL back to my Base44 app function called updateOrderTracking
6. If DHL call failed, logs the error

IMPORTANT NOTES:
- This uses the DHL SANDBOX. The sandbox API URL is https://api-sandbox.dhl.com/parcel/de/shipping/v2/orders
- For production, change to https://api.dhl.com/parcel/de/shipping/v2/orders and use production credentials
- The billingNumber "33333333330102" is a DHL sandbox test number — replace with your real one for production
- Shipper address must be replaced with real company address
