const router =
  require("express").Router();

const Project =
  require("../models/Project");

const auth =
  require("../middleware/authMiddleware");


// CREATE PROJECT

router.post(
  "/",
  auth,
  async (req, res) => {

    try {

      const project =
        await Project.create({

          name:
            req.body.name,

          description:
            req.body.description,

          userId:
            req.user.id,

        });

      res.json(project);

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);


// GET PROJECTS

router.get(
  "/",
  auth,
  async (req, res) => {

    try {

      const projects =
        await Project.find({

          userId:
            req.user.id,

        });

      res.json(projects);

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);

module.exports = router;