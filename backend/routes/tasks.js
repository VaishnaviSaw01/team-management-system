const router =
  require("express").Router();

const Task =
  require("../models/Task");

const auth =
  require("../middleware/authMiddleware");


// CREATE TASK

router.post(
  "/",
  auth,
  async (req, res) => {

    try {

      const task =
        await Task.create({

          title:
            req.body.title,

          projectId:
            req.body.projectId,

          status: "Pending",

          userId:
            req.user.id,

        });

      res.json(task);

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);


// GET TASKS

router.get(
  "/",
  auth,
  async (req, res) => {

    try {

      const tasks =
        await Task.find({

          userId:
            req.user.id,

        });

      res.json(tasks);

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);


// COMPLETE TASK

router.put(
  "/:id",
  auth,
  async (req, res) => {

    try {

      const updated =
        await Task.findByIdAndUpdate(

          req.params.id,

          req.body,

          { new: true }

        );

      res.json(updated);

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);


// DELETE TASK

router.delete(
  "/:id",
  auth,
  async (req, res) => {

    try {

      await Task.findByIdAndDelete(
        req.params.id
      );

      res.json({
        msg: "Deleted",
      });

    } catch (err) {

      res.status(500).json({
        error: err.message,
      });

    }

  }
);

module.exports = router;