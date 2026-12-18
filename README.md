# Acme Coffee Orders API

A small demo orders API for the fictional Acme Coffee shop. All data is dummy data.

## Endpoints

- `GET /orders`: list orders
- `GET /orders/{id}`: get one order
- `POST /orders`: create an order

## Gift subscriptions (behind flag)

Gift subscriptions let a customer buy a coffee subscription as a gift. The feature is behind the `gift_subscriptions` flag (`GIFT_SUBSCRIPTIONS_ENABLED`, default `false`), so it is off for everyone until launch.

- `POST /gifts`: buy a gift subscription. Returns `404` while the flag is off.
- Scheduled gift delivery: `POST /gifts` accepts an optional `scheduledFor` date (`YYYY-MM-DD`) in the JSON body, and the created gift includes `scheduledFor` (`null` if the buyer didn't pick a date). Still behind the `gift_subscriptions` flag.

## Run it

```bash
npm install
npm start
```

## Shipping

Orders over $25 ship free. Smaller orders pay a $3.50 shipping fee.
