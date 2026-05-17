# College Canteen n8n Automation

This folder contains an importable n8n workflow for a college canteen where students can browse menu items, buy items, and schedule pickup orders.

## Files

- `college-canteen-order-scheduler.workflow.json`: n8n workflow import file.
- `college-canteen-order-scheduler-setup.md`: setup and testing guide.

## What It Does

- `GET /webhook/canteen/menu`: returns menu items and available pickup slots.
- `POST /webhook/canteen/order`: validates a student order, calculates total, and stores it in n8n workflow static data.
- `GET /webhook/canteen/orders`: shows scheduled orders for canteen staff.
- `POST /webhook/canteen/cancel`: cancels an order if pickup is more than 10 minutes away.
- Schedule trigger every 15 minutes: creates reminder and kitchen-prep payloads for upcoming orders.

The workflow uses n8n built-in nodes only: Webhook, Code, Respond to Webhook, and Schedule Trigger. No credentials are required for the first version.

## Import

1. Open n8n.
2. Create a new workflow.
3. Use the workflow menu, then choose **Import from File**.
4. Select `outputs/n8n/college-canteen-order-scheduler.workflow.json`.
5. Save the workflow.
6. Activate or publish the workflow before using the production webhook URLs.

n8n stores workflows as JSON and supports importing from file. n8n scheduled triggers only run when the workflow is published/active.

## Test Payload

Use this JSON body with `POST /webhook/canteen/order`. Change `pickupAt` to a future ISO date-time at least 15 minutes ahead and between 08:00 and 18:00.

```json
{
  "student": {
    "name": "Aarav Sharma",
    "rollNo": "CSE-2026-041",
    "phone": "+919999999999",
    "email": "aarav@example.edu"
  },
  "pickupAt": "2026-05-09T13:30:00+05:30",
  "items": [
    {
      "id": "veg-meal",
      "quantity": 1
    },
    {
      "id": "tea",
      "quantity": 2
    }
  ],
  "paymentStatus": "pay_at_counter",
  "notes": "Less spicy"
}
```

## Example Responses

Successful order:

```json
{
  "success": true,
  "message": "Order CNT-... scheduled for 2026-05-09T08:00:00.000Z",
  "payment": {
    "amount": 90,
    "currency": "INR",
    "method": "pay_at_counter"
  }
}
```

Validation failure:

```json
{
  "success": false,
  "errors": [
    "pickupAt must be at least 15 minutes from now"
  ]
}
```

## Staff Usage

Open the orders webhook to view all orders:

```text
GET /webhook/canteen/orders
```

Filters:

```text
GET /webhook/canteen/orders?status=scheduled
GET /webhook/canteen/orders?date=2026-05-09
GET /webhook/canteen/orders?rollNo=CSE-2026-041
```

Cancel an order:

```json
{
  "orderId": "CNT-EXAMPLE",
  "reason": "Student requested cancellation"
}
```

## Production Notes

This is a working starter workflow, but a real canteen should add:

- Authentication for staff endpoints.
- Permanent storage such as Google Sheets, Airtable, Supabase, Postgres, or MySQL.
- Payment gateway integration such as Stripe, Razorpay, or UPI payment links.
- Notification nodes for WhatsApp, SMS, email, or Slack.
- A frontend form or mobile app that calls these webhook endpoints.

The current workflow stores orders in n8n workflow static data. That is fine for demos and pilots, but database or spreadsheet storage is better for production records.
