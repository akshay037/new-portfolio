const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    experience: {
      type: Number,
      required: true,
    },
    projects: {
      type: Number,
      required: true,
    },
    companies: {
      type: Number,
      required: true,
    },
    about: {
      type: String,
      required: true,
    },
    companyList: [
      {
        companyName: {
          type: String,
          required: true,
        },
        role: {
          type: String,
          required: true,
        },
        logo: {
          type: String,
        },
        experience: {
          type: String,
        },
        website: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("about", aboutSchema);
