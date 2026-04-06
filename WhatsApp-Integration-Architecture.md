# WhatsApp Business API — Tracking Bot Architecture for IGotPiercings

## 1. Recommended BSP for EU E-Commerce

**Primary: Meta Cloud API (direct) + n8n**
**Alternative BSP: 360dialog (Berlin-based, GDPR-compliant)**

| Criteria | Meta Cloud API (Direct) | 360dialog |
|---|---|---|
| GDPR | Meta DPA available | Berlin HQ, EU DPA built-in |
| n8n Integration | Native node (`n8n-nodes-base.whatsapp`) | HTTP Request node |
| Setup Cost | Free (Meta hosts infra) | €0/month (pay-per-message only) |
| Per-message (DE, Service) | **Free** (24h window) | **Free** (24h window) |
| Per-message (DE, Utility) | ~€0.04 | ~€0.04 + small markup |
| Template Approval | Via Meta Business Manager | Via 360dialog Hub |
| Best For | Direct control, cost savings | Managed experience, multi-number |

**Recommendation:** Use **Meta Cloud API directly** via n8n's built-in WhatsApp node. For your use case (tracking inquiries = service messages), most replies are **free** since customers initiate the conversation and you respond within 24h.

### Cost Estimate (1,000 orders/month)
- Customer-initiated tracking queries (service window): **€0** 
- Proactive shipping notifications (utility template): ~€0.04 × 1,000 = **€40/month**
- Total Meta fees: **~€40/month**

---

## 2. Full Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CUSTOMER                                 │
│  "Meine Bestellnummer ist 2026504236"                       │
└────────────────┬────────────────────────────────────────────┘
                 │ WhatsApp Message
                 ▼
┌─────────────────────────────────────────────────────────────┐
│              META CLOUD API                                  │
│  Webhook → POST https://aidler.app.n8n.cloud/webhook/wa    │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                    N8N WORKFLOW                               │
│                                                              │
│  1. Webhook Trigger (receive message)                        │
│  2. Extract order number (regex)                             │
│  3. Query Base44 Order entity                                │
│  4. IF: order found?                                         │
│     ├─ YES + shipped → Reply with tracking                   │
│     ├─ YES + not shipped → Reply "in Bearbeitung"            │
│     └─ NO → Reply "Bestellung nicht gefunden"                │
│  5. Log conversation to Base44                               │
│  6. Respond to Webhook                                       │
└─────────────────────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│              BASE44 (Your Backend)                            │
│  Order entity: status, tracking_number, invoice_number       │
│  WhatsAppLog entity: phone, message, response, timestamp     │
└─────────────────────────────────────────────────────────────┘
```

### Step-by-Step Setup

1. **Create Meta Business Account** → business.facebook.com
2. **Set up WhatsApp Business Profile** → Meta Business Manager → WhatsApp Accounts
3. **Generate permanent access token** → System Users → Generate Token (whatsapp_business_messaging permission)
4. **Register webhook URL** → Point to n8n production webhook
5. **Create message templates** → Submit for Meta approval (see Section 5)
6. **Build n8n workflow** (see Section 4)
7. **Verify webhook with Meta challenge** (GET request with hub.verify_token)

---

## 3. Technical Specifications

### 3.1 Webhook Structure (Inbound Messages from Meta)

```json
{
  "object": "whatsapp_business_account",
  "entry": [
    {
      "id": "WHATSAPP_BUSINESS_ACCOUNT_ID",
      "changes": [
        {
          "value": {
            "messaging_product": "whatsapp",
            "metadata": {
              "display_phone_number": "4915123456789",
              "phone_number_id": "PHONE_NUMBER_ID"
            },
            "contacts": [
              {
                "profile": { "name": "Rikardo Adler" },
                "wa_id": "4915198765432"
              }
            ],
            "messages": [
              {
                "from": "4915198765432",
                "id": "wamid.XXXX",
                "timestamp": "1707800000",
                "text": { "body": "Meine Bestellnummer ist 2026504236" },
                "type": "text"
              }
            ]
          },
          "field": "messages"
        }
      ]
    }
  ]
}
```

### 3.2 Payload Parsing Logic (n8n Code Node)

```javascript
const webhook = $input.first().json;

// Handle Meta webhook verification (GET challenge)
if (webhook.query?.['hub.mode'] === 'subscribe') {
  return { json: { challenge: webhook.query['hub.challenge'] } };
}

const entry = webhook.body?.entry?.[0];
const change = entry?.changes?.[0]?.value;
const message = change?.messages?.[0];

if (!message || message.type !== 'text') {
  return { json: { skip: true, reason: 'not a text message' } };
}

const customerPhone = message.from;
const customerName = change.contacts?.[0]?.profile?.name || 'Kunde';
const messageBody = message.text.body;
const messageId = message.id;
const phoneNumberId = change.metadata.phone_number_id;

return {
  json: {
    customerPhone,
    customerName,
    messageBody,
    messageId,
    phoneNumberId,
    timestamp: new Date().toISOString(),
  }
};
```

### 3.3 Order Number Extraction (Regex)

```javascript
const text = $json.messageBody;

// Match patterns:
// "2026504236" (plain number, 8-13 digits)
// "#2026504236" (with hash)
// "Bestellnummer 2026504236"
// "order 2026504236"
// "IGP-2026504236"

const patterns = [
  /(?:bestellnummer|bestell-nr|order|bestellung|nummer)[:\s#]*(\d{8,13})/i,
  /(?:IGP-?)(\d{8,13})/i,
  /#(\d{8,13})/,
  /\b(\d{10,13})\b/,  // standalone 10-13 digit number (invoice numbers)
];

let orderNumber = null;
for (const pattern of patterns) {
  const match = text.match(pattern);
  if (match) {
    orderNumber = match[1];
    break;
  }
}

return {
  json: {
    ...$json,
    orderNumber,
    hasOrderNumber: !!orderNumber,
  }
};
```

### 3.4 API Endpoint: Order Lookup

Query Base44 directly via HTTP Request node in n8n:

**URL:** `GET https://igp.base44.app/api/apps/698234b86174d40f10a9e619/entities/Order`

**Query filter:** `?filter=invoice_number:eq:{{orderNumber}}`

**Headers:**
```
Authorization: Bearer 930137bf3c4e4a4c9ab76ed110f47493
Content-Type: application/json
```

### 3.5 JSON Responses

**Order found + shipped:**
```json
{
  "status": "found_shipped",
  "order": {
    "invoice_number": "2026504236",
    "status": "Shipped",
    "tracking_number": "0034043333301010009911031",
    "tracking_url": "https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=0034043333301010009911031",
    "shipping_name": "Rikardo Adler",
    "shipped_date": "2026-02-13"
  }
}
```

**Order found + not shipped:**
```json
{
  "status": "found_not_shipped",
  "order": {
    "invoice_number": "2026504236",
    "status": "Packed",
    "tracking_number": null,
    "shipping_name": "Rikardo Adler"
  }
}
```

**Order not found:**
```json
{
  "status": "not_found",
  "query": "2026504236"
}
```

---

## 4. N8N Workflow — Node by Node

### Node 1: Webhook Trigger
- **Type:** Webhook
- **Method:** POST
- **Path:** `/webhook/whatsapp-incoming`
- **Response Mode:** "Respond to Webhook" (at end of workflow)

### Node 2: Parse Message (Code)
- Extract `customerPhone`, `messageBody`, `phoneNumberId` from Meta payload
- (Code from Section 3.2)

### Node 3: Extract Order Number (Code)
- Regex extraction (Code from Section 3.3)
- Output: `orderNumber` or `null`

### Node 4: IF — Has Order Number?
- **Condition:** `{{ $json.hasOrderNumber }}` equals `true`
- **True:** → Node 5 (Lookup Order)
- **False:** → Node 8 (No Order Number Response)

### Node 5: HTTP Request — Lookup Order in Base44
- **Method:** GET
- **URL:** `https://igp.base44.app/api/apps/698234b86174d40f10a9e619/entities/Order?filter=invoice_number:eq:{{ $('Extract Order Number').item.json.orderNumber }}`
- **Headers:** Authorization Bearer token

### Node 6: IF — Order Found?
- **Condition:** Response array length > 0
- **True:** → Node 7 (Check Status)
- **False:** → Node 9 (Not Found Response)

### Node 7: IF — Is Shipped?
- **Condition:** `{{ $json[0].status }}` equals `Shipped`
- **True:** → Node 10 (Tracking Response)
- **False:** → Node 11 (Not Yet Shipped Response)

### Node 8: No Order Number — Send WhatsApp Reply
- **Type:** HTTP Request (Meta API)
- **Method:** POST
- **URL:** `https://graph.facebook.com/v21.0/{{ $('Parse Message').item.json.phoneNumberId }}/messages`
- **Headers:** `Authorization: Bearer YOUR_META_TOKEN`
- **Body:** (see German template in Section 5)

### Node 9: Order Not Found — Send WhatsApp Reply
- Same structure as Node 8, different message body

### Node 10: Shipped — Send Tracking Info
- Same structure, includes tracking number + DHL link

### Node 11: Not Yet Shipped — Send Status Update
- Same structure, informs about current status

### Node 12: Log Conversation (HTTP Request to Base44)
- POST to WhatsAppLog entity
- Saves: phone, message_in, message_out, order_number, timestamp

### Sending a WhatsApp Reply (HTTP Request format)

```json
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "{{ $json.customerPhone }}",
  "type": "text",
  "text": {
    "preview_url": true,
    "body": "Deine Sendung ist unterwegs! 📦\n\nTracking-Nummer: {{ tracking_number }}\n\nVerfolge dein Paket hier:\nhttps://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode={{ tracking_number }}"
  }
}
```

---

## 5. WhatsApp Response Templates (German)

### Template 1: `tracking_info` (Utility — requires Meta approval)
**For proactive shipping notifications sent OUTSIDE 24h window**

```
Hallo {{1}}! 📦

Deine Bestellung #{{2}} wurde versendet!

Tracking-Nummer: {{3}}
Verfolge dein Paket: {{4}}

Lieferung in 1-3 Werktagen.

Dein IGotPiercings Team 💎
```

### Free-form replies (within 24h service window — FREE):

**Shipped:**
```
Hallo {name}! 📦

Deine Bestellung #{invoice_number} wurde versendet!

🚚 Tracking-Nummer: {tracking_number}

Verfolge dein Paket hier:
https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode={tracking_number}

Die Lieferung dauert in der Regel 1-3 Werktage.

Bei Fragen sind wir gerne für dich da! 💎
— Dein IGotPiercings Team
```

**Not yet shipped:**
```
Hallo {name}! 👋

Deine Bestellung #{invoice_number} wird gerade bearbeitet.
Status: {status_german}

Sobald dein Paket versendet wird, erhältst du automatisch deine Tracking-Nummer.

Danke für deine Geduld! 💎
— Dein IGotPiercings Team
```

**Order not found:**
```
Hallo! 🤔

Leider konnte ich keine Bestellung mit der Nummer "{input}" finden.

Bitte überprüfe deine Bestellnummer — du findest sie in deiner Bestellbestätigung per E-Mail.

Falls du weitere Hilfe brauchst, schreib uns einfach! 💎
— Dein IGotPiercings Team
```

**No order number detected:**
```
Hallo {name}! 👋

Willkommen bei IGotPiercings! 💎

Um deinen Versandstatus abzufragen, sende mir bitte deine Bestellnummer.
Du findest sie in deiner Bestellbestätigung per E-Mail.

Beispiel: "Meine Bestellnummer ist 2026504236"
```

**Status mapping (German):**
```javascript
const STATUS_DE = {
  'Pending': 'Bestellt — wird bald bearbeitet',
  'Processing': 'In Bearbeitung',
  'Packing': 'Wird gerade gepackt',
  'Packed': 'Verpackt — Versandlabel wird erstellt',
  'Shipped': 'Versendet',
  'Completed': 'Zugestellt',
};
```

---

## 6. 24-Hour Service Window & Template Rules

### How It Works (Post July 2025)

```
Customer sends message → 24h SERVICE WINDOW opens
                         ↓
                    Within 24h:
                    ✅ Free-form text replies: FREE
                    ✅ Utility templates: FREE
                    ❌ Marketing templates: PAID (~€0.11/msg DE)
                         ↓
                    After 24h:
                    ❌ Free-form text: BLOCKED
                    ✅ Pre-approved templates only: PAID
```

### Key Rules

1. **Service window = 24h from last customer message.** Each new customer message resets the timer.
2. **Within window:** Reply with any free-form text — no cost, no template needed.
3. **Outside window:** Only pre-approved template messages (utility/marketing) — paid per message.
4. **Click-to-WhatsApp ads:** Extend window to **72 hours** and all messages are free.
5. **Template approval:** Submit via Meta Business Manager → typically approved in minutes to hours.
6. **Template categories:**
   - **Utility** (order updates, shipping): ~€0.04/msg in DE
   - **Marketing** (promos, re-engagement): ~€0.11/msg in DE
   - **Authentication** (OTP codes): ~€0.04/msg in DE
   - **Service** (customer-initiated replies): **FREE**

### Strategy for IGotPiercings
- **Tracking queries** → Customer initiates → respond within 24h → **FREE**
- **Proactive shipping notifications** → You initiate → use utility template → **€0.04/msg**
- **Never send marketing** via this bot — keep it transactional only

---

## 7. Edge Case Handling

### 7.1 Human Takeover

```javascript
// In n8n: Detect keywords that need human intervention
const HUMAN_KEYWORDS = [
  /reklamation/i, /beschwerde/i, /kaputt/i, /defekt/i,
  /rückgabe/i, /umtausch/i, /storno/i, /mitarbeiter/i,
  /mensch/i, /support/i, /hilfe/i, /problem/i,
];

const needsHuman = HUMAN_KEYWORDS.some(rx => rx.test(messageBody));

if (needsHuman) {
  // 1. Reply: "Ein Mitarbeiter wird sich bei dir melden!"
  // 2. Send Slack/email notification to team
  // 3. Flag conversation in WhatsAppLog
}
```

**Auto-reply:**
```
Danke für deine Nachricht! 🙏

Dein Anliegen wird an unser Team weitergeleitet.
Wir melden uns schnellstmöglich bei dir — in der Regel innerhalb von 2 Stunden.

— Dein IGotPiercings Team 💎
```

### 7.2 Abuse / Spam Prevention

```javascript
// Rate limit per phone number
const MAX_MESSAGES_PER_HOUR = 10;
const MAX_MESSAGES_PER_DAY = 30;

// In n8n Code node:
// 1. Query WhatsAppLog for messages from this phone in last hour
// 2. If count > MAX_MESSAGES_PER_HOUR → don't reply, log as spam
// 3. If count > MAX_MESSAGES_PER_DAY → send one-time "too many requests" reply

// Block list check
const BLOCKED_PHONES = []; // Maintain in Base44 entity
```

### 7.3 Invalid Order Attempts

```javascript
// After 3 failed lookups from same number in 1 hour
const failedAttempts = getRecentFailedLookups(phone, '1h');

if (failedAttempts >= 3) {
  // Reply: "Bitte kontaktiere uns per E-Mail: info@igotpiercings.com"
  // Flag for review
}
```

### 7.4 Rate Limiting (n8n Side)

- n8n webhook already serializes requests
- Add 1-second delay between API calls to Base44
- Use Meta's rate limits: 80 messages/second (Cloud API)
- For burst protection: n8n queue mode (self-hosted) or built-in n8n Cloud throttling

---

## 8. Database Structure (Base44 Entities)

### Entity: `WhatsAppConversation`
```
Fields:
  phone_number        String    (required) — Customer WhatsApp number
  customer_name       String    — Profile name from WhatsApp
  state               Enum      — [idle, awaiting_order, tracking_sent, human_takeover]
  last_message_at     DateTime  — For 24h window tracking
  last_order_queried  String    — Last invoice_number looked up
  messages_today      Number    — Rate limiting counter
  is_blocked          Boolean   — Spam flag
  marketing_opt_in    Boolean   — GDPR consent for marketing messages
  opt_in_date         DateTime  — When consent was given
  opt_in_source       String    — "whatsapp_bot", "checkout", "website"
  created_at          DateTime
```

### Entity: `WhatsAppMessage`
```
Fields:
  conversation_id     Relation  → WhatsAppConversation
  direction           Enum      — [inbound, outbound]
  wa_message_id       String    — Meta's wamid for deduplication
  message_text        String    — Content (truncated for GDPR)
  message_type        Enum      — [text, template, image, interactive]
  template_name       String    — If template was used
  order_number        String    — Extracted order number (if any)
  response_type       Enum      — [tracking, not_shipped, not_found, human, error, greeting]
  created_at          DateTime
  meta_status         Enum      — [sent, delivered, read, failed]
```

### Entity: `WhatsAppTemplate`
```
Fields:
  name                String    — Template identifier
  category            Enum      — [utility, marketing, authentication]
  language            String    — "de"
  body_text           String    — Template body with {{1}} placeholders
  meta_status         Enum      — [pending, approved, rejected]
  meta_template_id    String
```

---

## 9. Scaling Architecture (10k+ Customers/Month)

```
                    ┌──────────────────┐
                    │   Meta Cloud API  │
                    │   (managed by     │
                    │    Meta)          │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │   n8n Cloud       │
                    │   (Pro plan)      │
                    │   - 10k+ execs    │
                    │   - Webhook queue │
                    │   - Auto-retry    │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
     ┌──────────────┐ ┌──────────┐ ┌──────────────┐
     │  Base44       │ │  DHL API │ │  Slack/Email  │
     │  (Orders +    │ │  (Track) │ │  (Human       │
     │   WA Logs)    │ │          │ │   Takeover)   │
     └──────────────┘ └──────────┘ └──────────────┘
```

### Scaling Recommendations

| Scale | Architecture | n8n Plan | Monthly Cost |
|---|---|---|---|
| <500 msg/mo | n8n Cloud Starter | Starter | ~€20 + €0 Meta |
| 500-5k msg/mo | n8n Cloud Pro | Pro | ~€50 + €40 Meta |
| 5k-50k msg/mo | n8n Cloud Pro + queue | Pro | ~€50 + €200 Meta |
| 50k+ msg/mo | n8n Self-hosted + Redis queue | Self-hosted | Server + Meta fees |

### Performance Optimizations

1. **Deduplication:** Store `wa_message_id` in WhatsAppMessage, skip if already processed
2. **Caching:** Cache recent order lookups (by invoice_number) in n8n static data for 5 minutes
3. **Async logging:** Log conversations AFTER sending reply (don't block response)
4. **Webhook response:** Respond 200 to Meta immediately, process asynchronously

---

## 10. Security Best Practices

### 10.1 Webhook Signature Verification

Meta signs every webhook payload with `X-Hub-Signature-256`. Verify in n8n:

```javascript
// First node in workflow — verify Meta signature
const crypto = require('crypto');

const APP_SECRET = 'YOUR_META_APP_SECRET'; // From Meta Developer Console
const signature = $input.first().json.headers['x-hub-signature-256'];
const payload = JSON.stringify($input.first().json.body);

const expectedSignature = 'sha256=' + crypto
  .createHmac('sha256', APP_SECRET)
  .update(payload)
  .digest('hex');

if (signature !== expectedSignature) {
  throw new Error('Invalid webhook signature — possible spoofing');
}

return $input.first();
```

### 10.2 Webhook Verification (Initial Setup)

Meta sends a GET request to verify your webhook:

```javascript
// Handle in n8n or separate endpoint
// Meta sends: hub.mode=subscribe&hub.verify_token=YOUR_TOKEN&hub.challenge=CHALLENGE
// You must return the challenge value

if (query['hub.mode'] === 'subscribe' && query['hub.verify_token'] === 'igp-wa-verify-2026') {
  return query['hub.challenge']; // Return plain text
}
```

### 10.3 Security Checklist

- [ ] **Webhook signature verification** on every request (HMAC SHA-256)
- [ ] **HTTPS only** for all webhook URLs (n8n Cloud handles this)
- [ ] **Token rotation:** Rotate Meta access tokens every 60 days
- [ ] **IP allowlisting:** Meta webhook IPs only (if self-hosted)
- [ ] **Rate limiting:** Max 10 messages/hour per phone number
- [ ] **Input sanitization:** Never inject user message text into API queries directly
- [ ] **GDPR compliance:**
  - Store only necessary data (phone + order number + timestamp)
  - Delete conversation logs after 90 days
  - Honor deletion requests ("Lösch meine Daten")
  - Marketing opt-in must be explicit and documented
- [ ] **No PII in logs:** Don't log full message bodies in n8n execution logs
- [ ] **Separate tokens:** Use different tokens for WhatsApp API vs Base44 API
- [ ] **Monitor:** Set up alerts for unusual message volume (>100/hour = potential abuse)

---

## 11. Quick Start Checklist

1. [ ] Create Meta Business Account + WhatsApp Business Profile
2. [ ] Get phone number verified (can use existing business number)
3. [ ] Generate System User access token with `whatsapp_business_messaging` permission
4. [ ] Submit `tracking_info` utility template for Meta approval
5. [ ] Create `WhatsAppConversation` and `WhatsAppMessage` entities in Base44
6. [ ] Build n8n workflow (Nodes 1-12 from Section 4)
7. [ ] Configure webhook URL in Meta Developer Console
8. [ ] Verify webhook with challenge response
9. [ ] Test with your own WhatsApp number
10. [ ] Go live — announce on website/checkout: "Track per WhatsApp: +49 XXX"

---

## 12. Important Note on Current DHL Issue

Before implementing WhatsApp, **fix the Base44 `updateOrderTracking` timeout** first. The Update Order node in your DHL n8n workflow gets a 502 because it sends the entire base64 PDF label through a Deno function that times out.

**Fix:** Replace the HTTP Request to `updateOrderTracking` function with a direct PATCH to the Base44 entity API:

- **Method:** PATCH
- **URL:** `https://igp.base44.app/api/apps/698234b86174d40f10a9e619/entities/Order/{{ $json.order_id }}`
- **Body:** `{ "tracking_number": "...", "dhl_label_url": "..." }`

This bypasses the Deno function timeout and writes directly to the database. The WhatsApp tracking bot depends on `tracking_number` being properly saved on the Order entity.
