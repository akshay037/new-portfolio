const {
  getAllProjects,
  addProject,
  deleteProject,
  updateProject,
  contactUs,
  login,
  getContactUs,
  addBlog,
  getAllBlogs,
  deleteBlog,
  updateBlog,
  getAbout,
} = require("../controllers/projectController");

const router = require("express").Router();

router
  .get("/", getAllProjects)
  .get("/about", getAbout)
  .post("/create-project", addProject)
  .delete("/remove-project/:_id", deleteProject)
  .put("/modify-project/:_id", updateProject)
  .post("/login", login)
  .post("/contactUs", contactUs)
  .get("/getContactUs", getContactUs)
  .get("/getAllBlogs", getAllBlogs)
  .post("/create-blog", addBlog)
  .delete("/remove-blog/:_id", deleteBlog)
  .put("/modify-blog/:_id", updateBlog);

module.exports = router;
