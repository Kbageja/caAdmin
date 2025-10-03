import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Add Subject
export const addSubject = async (req, res) => {
  try {
    const { ca_type, name } = req.body;

    const subject = await prisma.subject.create({
      data: { ca_type, name }
    });

    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
  
};

// Get All Subjects
export const getSubjects = async (req, res) => {
  try {
    const subjects = await prisma.subject.findMany();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const addTopic = async (req, res) => {
  try {
    const { ca_type, subjectId, name } = req.body;

    const topic = await prisma.topic.create({
      data: { ca_type, subjectId, name }
    });

    res.json(topic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTopics = async (req, res) => {
  try {
    const topics = await prisma.topic.findMany({
      include: { subject: true }
    });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addSubtopic = async (req, res) => {
  try {
    const { ca_type, subjectId, topicId, name } = req.body;

    const subtopic = await prisma.subtopic.create({
      data: { ca_type, subjectId, topicId, name }
    });

    res.json(subtopic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSubtopics = async (req, res) => {
  try {
    const subtopics = await prisma.subtopic.findMany({
      include: { subject: true, topic: true }
    });
    res.json(subtopics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const addQuestion = async (req, res) => {
  try {
    const { ca_type, question, answer, subjectId, topicId, subtopicId } = req.body;

    const newQuestion = await prisma.question.create({
      data: { ca_type, question, answer, subjectId, topicId, subtopicId }
    });

    res.json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getQuestions = async (req, res) => {
  try {
    const questions = await prisma.question.findMany({
      include: { subject: true, topic: true, subtopic: true }
    });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
