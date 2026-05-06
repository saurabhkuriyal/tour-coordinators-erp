import mongoose from "mongoose";

const coordinatorSchema = new mongoose.Schema({
    id: {
        type: String
    },
    name: {
        type: String
    },
    trips: [
        {
            tripId: {
                type: String
            },
            tripName: {
                type: String
            },
            status: {
                type: String
            },
            busyDates: {
                type: [String],
            },
        }
    ]
});

const Coordinator = mongoose.models.Coordinator || mongoose.model("Coordinator", coordinatorSchema);
export default Coordinator;