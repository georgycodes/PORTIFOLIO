export const PROJECTS = [
  {
    title: 'AI Face Recognition Attendance System',
    tech: ['Python', 'OpenCV', 'face_recognition (dlib)', 'Flask', 'Jinja2'],
    points: [
      'Built a real-time web-based attendance system using AI face recognition, replacing manual registers and fingerprint scanners.',
      "Encoded face images into 128-dimensional vectors using dlib's deep learning model; matched live webcam frames via Euclidean distance.",
      'Automated attendance logging (name, date, time, status) into CSV; displayed records dynamically via a Flask dashboard with Jinja2 templates.',
    ],
  },
  {
    title: 'Neuro-Symbolic Video Reasoning Engine',
    tech: [
      'Python',
      'YOLOv8',
      'Vision Transformer (ViT)',
      'CNN',
      'Gemini 2.5 Flash API',
      'OpenCV',
    ],
    points: [
      'Designed a video intelligence system that converts raw surveillance footage into structured, queryable events — enabling efficient querying without reprocessing raw video.',
      'Pipeline: YOLOv8 object detection → cross-frame tracking → CNN spatial features → ViT temporal modeling → symbolic rule-based event classification (walking, waiting, congestion).',
      'Integrated the Gemini 2.5 Flash API as a natural-language query interface; applicable to surveillance, traffic analysis, and behavior understanding.',
    ],
  },
  {
    title: 'QikAI — LLM Built From Scratch',
    tech: ['Python', 'custom BPE tokenizer', 'PyTorch'],
    points: [
      'Personal project building a language model from the ground up rather than fine-tuning an existing one, with the main goal of implementing differential attention in a ~2M parameter model.',
      'Designed and implemented a custom Byte Pair Encoding (BPE) tokenizer, currently being optimized to handle a 10K-token vocabulary.',
      'Ongoing exploration of transformer internals — attention, training loops — as part of a deliberate "understand it from first principles" approach.',
    ],
  },
]
