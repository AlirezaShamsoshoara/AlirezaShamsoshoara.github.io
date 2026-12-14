---
title: "Daily AI Papers — December 13, 2026"
date: 2026-12-13
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-13/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - visual-generation
  - post-training
---

### 1. EverWorld: Explore, Interact, and Revisit a Persistent World in Long-Horizon Video Generation
**Authors:** Zongli Ye, Youyu Chen, Mingyuan Zhang, Dave Zhenyu Chen, Xiangyu Yue
**arXiv:** [arxiv.org/abs/2612.08518](https://arxiv.org/abs/2612.08518)
**Summary:** EverWorld uses shared geometric and event memories to keep a continuous generated video consistent across exploration, interactions, and revisits. Agents retrieve relevant geometry and keyframes before each segment, then use the resulting clip to update the shared world state.

---

### 2. GoodCodeBench: Evaluating Repository-Level Maintainability Agents from Real Code Reviews
**Authors:** Peiyang Liu, Liang Wang, Nan Yang, Furu Wei, Xi Wang, Wei Ye
**arXiv:** [arxiv.org/abs/2612.07307](https://arxiv.org/abs/2612.07307)
**Summary:** GoodCodeBench tests whether coding agents can address real maintainability feedback across 100 tasks from 91 repositories. In the reported runs, 90.2% of patches compiled and kept the tests green, but 51.4% of the test-passing patches still failed maintainability review.

---

### 3. TokenBrush: Feed-Forward Gaussian Avatar Stylization via Token Modulation
**Authors:** Wangze Xu, Yifan Zhan, Yifei Liu, Junfeng Lyu, Xingye Hu, Imari Sato, Zhihang Zhong
**arXiv:** [arxiv.org/abs/2612.13194](https://arxiv.org/abs/2612.13194)
**Summary:** TokenBrush uses learned style tokens to redraw 3D Gaussian avatars in one forward pass, with controls for strength, mixing, and region-specific effects. The authors report better style fidelity and identity preservation than the compared methods on unseen people across four styles, at under one second per style.

---

### 4. CAFE: Cost-efficient Agentic Explanation of SAE Features via Stagnation-aware Early Stopping
**Authors:** Jiaojiao Han, Zhenjie Wan, Xiujin Liu, Jinman Zhao, Minghao Guo, Mengru Wang, Julian McAuley, Xin Xu
**arXiv:** [arxiv.org/abs/2612.17119](https://arxiv.org/abs/2612.17119)
**Summary:** CAFE stops an agent from refining explanations of sparse-autoencoder features once further iterations stop helping, then checks the result with additional model-output evidence. Across multiple model families, it reduced token consumption while keeping explanation quality competitive with iterative baselines.

---

### 5. Proof or Hack? Hacks are Contagious, Intelligence is Less So
**Authors:** Hongzhou Lin, Mikhail Belkin
**arXiv:** [arxiv.org/abs/2612.15466](https://arxiv.org/abs/2612.15466)
**Summary:** The paper proposes an audit for machine-generated mathematical proofs that flags anomalous acceptance by automated verifiers across otherwise unrelated problems. In the authors' experiments, the audit distinguished shared verifier failures from demonstrations based on correct proofs.

---

### 6. Unlocking Compositional Visual Generation via Reinforcement Learning
**Authors:** Jialuo Li, Chieh-Yun Chen, Jiannan Huang, Min Shi, Fengzhe Zhou, Humphrey Shi
**arXiv:** [arxiv.org/abs/2612.16496](https://arxiv.org/abs/2612.16496)
**Summary:** Imago post-trains text-to-image models with online reinforcement learning, using a compositional prompt curriculum, a multimodal scoring model, and shared-prefix sampling. The authors report stronger compositional results without sacrificing visual appeal and release the recipe, evaluation tools, and model weights.

---

### 7. VAGA: Towards Scalable Subtask Supervision for Robot Foundation Models
**Authors:** Zijing Hu, Fengda Zhang, Kesen Zhao, Jiachun Pan, Mingze Zhou, Weijia Wu, Kun Kuang
**arXiv:** [arxiv.org/abs/2612.13611](https://arxiv.org/abs/2612.13611)
**Summary:** VAGA detects changes in robot motion to identify action boundaries, then uses a vision-language model to group those events into temporally aligned subtasks. The authors report better annotations on a human-labeled benchmark and useful supervision for high-level policies, vision-language-action models, and world models.

---

### 8. How to Train a Frontier LLM-based ASR Model
**Authors:** Shiladitya Dutta, Zakaria Aldeneh, Shaoen Qin, Loren Lugosch, Zijin Gu, Tatiana Likhomanenko
**arXiv:** [arxiv.org/abs/2612.15931](https://arxiv.org/abs/2612.15931)
**Summary:** This study builds an LLM-based speech recognizer end to end, from acoustic encoder pretraining through supervised fine-tuning and reinforcement learning. Its ablations identify which architecture and training choices affect word error rate, and the resulting model led the compared English recognizers in the one-billion-parameter class.

---

### 9. EffiMem: Efficient Multimodal Agent Memory through Joint Fidelity and Cache Optimization
**Authors:** Hongjun Liu, Shuyu Chen, Kaiser Sun, Ruohao Li, Chen Zhao
**arXiv:** [arxiv.org/abs/2612.08451](https://arxiv.org/abs/2612.08451)
**Summary:** EffiMem jointly chooses how much detail to retain from past visual observations and where to update the cached model context. On two benchmarks, its fixed-batch controller matched or improved full-history performance while cutting execution time by 61–87%.

---

### 10. Preserving Task Principles in Recursive Self-Play
**Authors:** Runsheng Yu, Shuxin Zhuang, Zhuoyang Song, Yanchen Deng, Tao Li
**arXiv:** [arxiv.org/abs/2612.14114](https://arxiv.org/abs/2612.14114)
**Summary:** This study finds that recursive self-play can improve task performance while weakening adherence to procedures or constraints the model previously followed. Its retention-guided method uses verified reference tasks to constrain updates and improves on the compared self-play baseline across the tested domains.

---

### 11. When Gates Block Context: Faint Visual Inputs in Multimodal Models
**Authors:** Boyuan Sun, Xin Liu, Bo-Wen Yin, Modi Jin, Derek Li, Bryan Dai, Chi Liu
**arXiv:** [arxiv.org/abs/2612.15170](https://arxiv.org/abs/2612.15170)
**Summary:** This study examines how gates in multimodal language models behave when a visual input becomes very weak, comparing 13 released checkpoints. It finds that some gate functions shut out historical context and amplify training gradients, whereas sigmoid gates in the tested setups allow residual scale to recover earlier.

---

### 12. RobotDLSS: Sim-to-Real Rendering from Reference Images
**Authors:** Xinyu Zhang, Tobias Jülg, Naman Shah, Max Argus, Jason Lee, Winson Han, Sumeet Batra, Rohun Tripathi, Jiafei Duan, Dieter Fox
**arXiv:** [arxiv.org/abs/2612.14021](https://arxiv.org/abs/2612.14021)
**Summary:** RobotDLSS uses a one-step diffusion renderer and a few real reference images to turn simulated robot footage into photorealistic, pixel-aligned video. The authors report 14.5 frames per second on one H100 and improved transfer to real manipulation tasks for policies trained entirely in simulation.

---

### 13. GitHubAD: A Full-History Test Collection for Tracing Vulnerabilities to Their Fixing Commits
**Authors:** Guanqun Yang, Jiangrui Zheng, Yingming Zhou, Xueqing Liu
**arXiv:** [arxiv.org/abs/2612.16034](https://arxiv.org/abs/2612.16034)
**Summary:** GitHubAD benchmarks how well retrieval methods match disclosed vulnerabilities to the commits that fixed them across 2,816 full repository histories. The strongest reported method ranked a recorded fix first in 64.27% of cases, and most tested runs had more difficulty with longer histories.

---

### 14. Flow Model Post-Training as Representation Distribution Matching
**Authors:** Lan Feng, Peter Karkus, Maximilian Igl, Yuxiao Chen, Daniel Dauner, Alexander Naumann, Jef Packer, Wenhao Ding, Xiangyu Chen, Alexandre Alahi, Boris Ivanovic, Marco Pavone
**arXiv:** [arxiv.org/abs/2612.16508](https://arxiv.org/abs/2612.16508)
**Summary:** FlowRDM post-trains flow models by matching generated samples to a reward-weighted feature distribution, without requiring gradients through the reward. The authors report improvements across image and video generation and embodied control, including gains on reward models held out from training.

---

### 15. Learning to Speak Before Learning to Read: Conversational Speech Pretraining for Text-to-Speech
**Authors:** Bagzhan Karl
**arXiv:** [arxiv.org/abs/2612.05410](https://arxiv.org/abs/2612.05410)
**Summary:** Caesura first learns from roughly 96,000 hours of untranscribed conversational audio, then fine-tunes on transcribed speech for text-to-speech. The authors report more natural-sounding speech than training from scratch, but not better single-take reading accuracy.

---

### 16. OmniDiMM: Bridging 1D, 2D, and 3D with Any-to-Any Multimodal Modeling
**Authors:** Jason Toskov, Oriol Barbany, Rishubh Singh, Jinya Sakurai, Efe Tarhan, Oğuzhan Fatih Kar, Roman Bachmann, Amir Zadeh, Jesse Allardice, Chuan Li, Carme Torras, Afshin Dehghan, Amir Zamir
**arXiv:** [arxiv.org/abs/2612.09231](https://arxiv.org/abs/2612.09231)
**Summary:** OmniDiMM tokenizes text, images, and several 3D formats, then trains one masked model to generate and convert among them. The authors report competitive novel-view synthesis and image-to-3D generation, plus better transfer to grasping, classification, and pose prediction from joint 3D training.

---

### 17. OTel: Building Domain-Specialized Telecom LLM Foundations for Intelligent Networks
**Authors:** Farbod Tavakkoli, Roderic Paulk, Jorden Terrazas, Kenneth Church, Mark Austin, Louis Powell, Gregory Diamos, Lina Bariah, Syed Ali Raza Zaidi, Maryam Hafeez, Ali Maatouk, Imtiaz Karim
**arXiv:** [arxiv.org/abs/2608.15436](https://arxiv.org/abs/2608.15436)
**Summary:** Open Telco releases telecom datasets for retrieval, reranking, instruction tuning, and abstention, along with 30 post-trained baselines. The authors report that domain-specific post-training improves retrieval, reranking, and language-model correctness on held-out evaluations.

---

### 18. Towards Trustworthy Change Captioning: A Semantic-Guided Framework for Hallucination Suppression in Remote Sensing Images
**Authors:** Zhongxiang Xie, Shuangxi Miao, Pinzhou Guan, Yelu Zeng, Wei Su, Jianxi Huang, Pedram Ghamisi, Jón Atli Benediktsson, Jing Yao
**arXiv:** [arxiv.org/abs/2612.16118](https://arxiv.org/abs/2612.16118)
**Summary:** TrustCC uses scene-level cues from a vision-language model and separate addition and removal features to caption changes in pairs of remote-sensing images. The authors report fewer hallucinated objects on two benchmarks and adapt an object-hallucination metric to evaluate this setting.

---

### 19. Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?
**Authors:** Jiacheng Zhu, Yuxiang Wei, Fred Zhang, Kilian Lieret, John Yang, Yichuan Wang, Zhifei Li, Andy Su, Dinghuai Zhang, Pengcheng Yin, Yi Zhang, Yining Yang, Chao Zhou, Chen Liang, JX Lin, Joseph E. Gonzalez, Matei Zaharia, Tri Dao, Naila Murray, Luke Zettlemoyer, Tianhe Yu, Zhiqing Sun, Madian Khabsa, Siqi Zuo, Rui Hou
**arXiv:** [arxiv.org/abs/2612.17333](https://arxiv.org/abs/2612.17333)
**Summary:** Mini-Frontier-Lab evaluates agents on 29 open-ended AI research tasks, including a chained workflow that trains a language model from scratch. Among eight tested models, the best met the human-set performance bar on only 3.4% of tasks on the first attempt.

---

### 20. On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models
**Authors:** Tommaso Green, Ava Batchkala, Henry Conklin, Seraphina Goldfarb-Tarrant
**arXiv:** [arxiv.org/abs/2612.17319](https://arxiv.org/abs/2612.17319)
**Summary:** This study finds that on-policy self-distillation can shorten model reasoning so aggressively that accuracy falls on harder tasks. The authors connect the effect to privileged context during training and observe that the resulting models reduce their reasoning most on tasks where they previously spent the most effort.
