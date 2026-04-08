const asyncHandler = require("express-async-handler");
const { uploadImage } = require("../utils/upload");
const Project = require("../models/Project");
const fs = require("fs/promises");
const path = require("path");
const sendEmail = require("../utils/email");
const User = require("../models/User");
const Admin = require("../models/Admin");
const cloudinary = require("cloudinary");
const Blog = require("../models/Blog");
const About = require("../models/About");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.getAllProjects = asyncHandler(async (req, res) => {
  const result = await Project.find();
  // console.log(result);
  res.status(200).json({ message: "Project Fetch success", result });
});

exports.getAbout = asyncHandler(async (req, res) => {
  const result = await About.find();
  console.log(result);
  res.status(200).json({ message: "About Fetch success", result });
});

exports.addProject = asyncHandler(async (req, res) => {
  uploadImage(req, res, async (err) => {
    console.log("-------- req", req.body);
    console.log("-------- req", req.file);
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Image upload error" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Image is not present" });
    }
    console.log("--------", req.file);
    try {
      const { secure_url } = await cloudinary.uploader.upload(req.file.path);
      console.log(secure_url);
      await Project.create({ ...req.body, image: secure_url });
      res.status(201).json({ message: "Project added successfully" });
    } catch (uploadError) {
      console.log(uploadError);
      res.status(500).json({ message: "Error uploading image to Cloudinary" });
    }
  });
});

exports.deleteProject = asyncHandler(async (req, res) => {
  const { _id } = req.params;
  const result = await Project.findById(_id);
  if (!result) {
    return res.status(404).json({ message: "Project not found" });
  }
  if (result.image) {
    const publicId = result.image.split("/").pop().split(".")[0];
    await cloudinary.uploader.destroy(publicId);
  }
  await Project.findByIdAndDelete(_id);
  res.status(200).json({ message: "Project deleted successfully" });
});

exports.updateProject = asyncHandler(async (req, res) => {
  uploadImage(req, res, async (err) => {
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Unable to upload" });
    }

    const { _id } = req.params;
    console.log(_id, "called");
    console.log(req.body, "req.body");

    try {
      const result = await Project.findById(_id);
      if (!result) {
        return res.status(404).json({ message: "Project not found" });
      }

      if (req.file) {
        // If there's a new image, delete the old one
        if (result.image) {
          const publicId = result.image.split("/").pop().split(".")[0];
          await cloudinary.uploader.destroy(publicId);
        }

        // Upload the new image to Cloudinary
        const { secure_url } = await cloudinary.uploader.upload(req.file.path);
        await Project.findByIdAndUpdate(_id, {
          ...req.body,
          image: secure_url,
        });
      } else {
        // If no new image, just update the project details
        await Project.findByIdAndUpdate(_id, { ...req.body });
      }

      res.status(200).json({ message: "Project updated successfully" });
    } catch (updateError) {
      console.error(updateError);
      res.status(500).json({ message: "Error updating the project" });
    }
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await Admin.findOne({ email });
  console.log(result);
  if (!result) {
    return res.status(401).json({ message: "Email is not registerd with us" });
  }
  if (result.password !== password) {
    return res.status(401).json({ message: "Password do not match" });
  }
  return res.status(200).json({
    message: "Login success",
    result: { _id: result._id, email: result.email },
  });
});

exports.contactUs = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      message: "Name, email, and message are required.",
    });
  }
  try {
    await sendEmail({
      message,
      email,
      name,
      subject: "Thank you for reaching out",
    });
    await User.create({ message, email, name });
    return res.status(200).json({ message: "Email send success" });
  } catch (err) {
    console.error("contactUs mail error:", err?.message || err);
    return res.status(503).json({
      message: sendEmail.publicMailErrorMessage(err),
    });
  }
});

exports.getContactUs = asyncHandler(async (req, res) => {
  const result = await User.find();
  console.log(result);
  res.status(200).json({ message: "Users Fetch success", result });
});

exports.addBlog = asyncHandler(async (req, res) => {
  uploadImage(req, res, async (err) => {
    console.log("-------- req", req.body);
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Image upload error" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Image is not present" });
    }
    console.log("--------", req.file);
    try {
      const { secure_url } = await cloudinary.uploader.upload(req.file.path);
      console.log(secure_url);
      await Blog.create({ ...req.body, image: secure_url });
      res.status(201).json({ message: "Blog added successfully" });
    } catch (uploadError) {
      console.log(uploadError);
      res.status(500).json({ message: "Error uploading image to Cloudinary" });
    }
  });
});

exports.getAllBlogs = asyncHandler(async (req, res) => {
  const result = await Blog.find();
  res.status(200).json({ message: "Blogs Fetch success", result });
});

exports.deleteBlog = asyncHandler(async (req, res) => {
  uploadImage(req, res, async (err) => {
    const { _id } = req.params;
    const result = await Blog.findById(_id);
    if (result.image) {
      await fs.unlink(path.join(__dirname, "..", "uploads", result.image));
    }
    await Blog.findByIdAndDelete(_id);
    res.status(200).json({ message: "Blog delete success" });
  });
});

exports.updateBlog = asyncHandler(async (req, res) => {
  uploadImage(req, res, async (err) => {
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Unable to upload" });
    }
    const { _id } = req.params;
    const result = await Blog.findById(_id);
    console.log(_id, "called");

    if (req.file) {
      if (result.image) {
        await fs.unlink(path.join(__dirname, "..", "uploads", result.image));
        console.log(result.image);
      }
      await Blog.findByIdAndUpdate(_id, {
        ...req.body,
        image: req.file.filename,
      });
    } else {
      await Blog.findByIdAndUpdate(_id, { ...req.body });
    }

    console.log(_id, req.body);
    res.status(200).json({ message: "Blog update success" });
  });
});
