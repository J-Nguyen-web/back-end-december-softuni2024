import { model, Schema, Types } from "mongoose";

const volcanoSchema = new Schema ({
    name: {
        type: String,
        required:[true, 'Name is required'],
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
    },
    elevation : {
        type: String,
        required: [true, 'Elevation is required'],
    },
    lastEruption : {
        type: String,
        required: [true, 'last eruption information is required'],
    },
    image : {
        type: String,
        required: [true, 'Image url is required'],
    },
    typeVolcano : {
        type: String,
        required: [true, 'Type is required'],
    },
    description : {
        type: String,
        required: [true, 'Description is required'],
    },
    voteList : [{
        type: Types.ObjectId,
        ref: 'User',
    }],
    owner : {
        type: Types.ObjectId,
        ref: 'User',
    }
});

const Volcano = model('Volcano', volcanoSchema);

export default Volcano;