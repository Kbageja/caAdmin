import express from "express";
import { addQuestion, addSubject, addSubtopic, addTopic, getQuestions, getSubjects, getSubtopics, getTopics } from "../controllers/addController.js";

const router = express.Router();

router.post("/addSubject", addSubject);
router.post("/addSubtopic", addSubtopic);
router.post("/addQuestion", addQuestion);
router.post("/addTopic", addTopic);
router.get("/getSubject", getSubjects);
router.get("/getSubtopics", getSubtopics);
router.get("/getQuestions", getQuestions);
router.get("/getTopics", getTopics);



export default router;
