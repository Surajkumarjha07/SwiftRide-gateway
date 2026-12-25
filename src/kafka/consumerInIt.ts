import kafka from "./kafkaClient.js";

const captains_fetched_consumer = kafka.consumer({ groupId: "captains-fetched-group" });
const ride_confirmed_notify_user = kafka.consumer({ groupId: "ride-confirmed-notify-user-group" });
const ride_cancelled_notify_captain = kafka.consumer({ groupId: "ride-cancelled-notify-captain-group" });
const payment_request_notify_user = kafka.consumer({ groupId: "payment-request-notify-user-group" })
const payment_processed_notify_captain = kafka.consumer({groupId: "payment-processed-notify-captain"});

async function consumerInit() {
    await Promise.all([
        captains_fetched_consumer.connect(),
        ride_confirmed_notify_user.connect(),
        ride_cancelled_notify_captain.connect(),
        payment_request_notify_user.connect(),
        payment_processed_notify_captain.connect()
    ]);
}

export { consumerInit, captains_fetched_consumer, ride_confirmed_notify_user, ride_cancelled_notify_captain, payment_request_notify_user, payment_processed_notify_captain };