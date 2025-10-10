const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    room_id: {
      type: String,
      required: true,
    },
    sender_id: {
      type: String,
      required: true,
    },
    receiver_id: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const chatModel = mongoose.model("chat", chatSchema);

module.exports = chatModel;
