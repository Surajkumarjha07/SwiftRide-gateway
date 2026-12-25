import { ride_confirmed_notify_user } from "../consumerInIt.js";
import rideConfirmedNotifyHandler from "../handlers/rideConfirmedNotify.handler.js";

async function rideConfirmedNotifyUser() {
    try {
        await ride_confirmed_notify_user.subscribe({topic: "ride-confirmed", fromBeginning: false});

        await ride_confirmed_notify_user.run({
            eachMessage: rideConfirmedNotifyHandler 
        });

    } catch (error) {
        throw new Error("Error in ride-confirmed-notify-consumer: " + (error as Error).message);
    }
}

export default rideConfirmedNotifyUser;