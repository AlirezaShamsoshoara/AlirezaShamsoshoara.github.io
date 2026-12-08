---
title: "Daily AI Papers — December 08, 2026"
date: 2026-12-08
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-08/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - video-generation
  - 3d-vision
---

### 1. Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming
**Authors:** Zhang, Jintao, Jiang, Kai, Chen, Jintao, Liu, Deyuan, Wang, Yaole, Wang, Xu, Li, Jungang, Guo, Zinan, Jia, Qi, Dai, Kunyan, Wang, Xiaohang, Liu, Yangshuai, Jin, Haopeng, Zhou, Jingjiang, Dai, Zikun, Zhang, Zhanqiang, Wu, Huimei, Xiong, Shuyue, Song, Baijun, Liu, Xuanyi, Tao, Siyu, Wang, Haoxu, Li, Ran, Chen, Dechuang, Wang, Yuji, Ning, Mang, Ye, Chengyang, Zhao, Lei, Zhao, Min, Zhu, Hongzhou, Tan, Hengkai, Wang, Zeyuan, Xiang, Chendong, Zheng, Kaiwen, Deng, Zhijie, Bao, Fan, Chen, Jianfei, Zhu, Jun
**arXiv:** [arxiv.org/abs/2612.05429](https://arxiv.org/abs/2612.05429)
**Summary:** Vidu S3 is a family of models for interactive avatars, live video editing, and playable worlds generated from game descriptions. The authors report that all three models render 1080p video in real time on consumer GPUs and support synchronized stereo views.

---

### 2. Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots
**Authors:** Huang, Shiyu, He, Junjie, Fan, Lianrui, Yu, Qize, Song, Zetian, Song, Wenxuan, U, Ieng Hou, Li, Peiyan, Xie, Yifan, Liu, Jinkun, Chen, Wen-Tse, Xie, Ji, Chen, Yue, Wang, Yuran, Wang, Kaixuan, Chen, Hongming, You, Jiadi, Qin, Yiming, Ping, Bowen, Sun, Qiao, Wang, Weijie, Zhang, Wenbo, Chen, Feng, Liu, Akide, Wu, Biao, Wang, Haoxiao, Zhang, Chenyangguang, Tian, Feng, Zhou, Huichi, Huang, Yuxuan, Niu, Lihui, Zhu, Jiangyou, Xu, Junjia, Chen, Shuai, Liu, Hanwu, Zhang, Jiaqi, Zhang, Zeyu, Liu, Chang, Li, Zexi, Sun, Yifei, Xu, Zizhe, Hu, Jie, Chen, Donny Y., Bian, Jiawang, Bai, Chenjia, Xu, Mengdi, Huang, Yan, Fang, Bin, Mu, Yao, Li, Zhongyu, Zheng, Xinhu, Li, Haoang, Li, Hongsheng, Schneider, Jeff, Ding, Wenbo, Luo, Ping, Cui, Baoqiu
**arXiv:** [arxiv.org/abs/2612.05701](https://arxiv.org/abs/2612.05701)
**Summary:** The authors propose six levels for describing how deployed robots acquire and retain capabilities, along with an evaluation protocol that uses held-out tasks and matched controls. An audit of 24 selected systems found no public evidence that any met the framework’s full criteria for sustained autonomous improvement.

---

### 3. Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds
**Authors:** Choi, Hyunwook, Lee, Jungho, Kim, Hyunsung, Chung, Dahyun, Park, Geon Yeong, Kim, Seungryong, Kim, Jin-Hwa, Han, Dongyoon, Yun, Sangdoo
**arXiv:** [arxiv.org/abs/2612.11222](https://arxiv.org/abs/2612.11222)
**Summary:** Seoul Drive Model couples street-view-conditioned video generation with a traffic simulation built from Seoul’s lane maps, signals, and traffic measurements. It turns natural-language what-if requests into simulations and renders consistent views from different vehicles.

---

### 4. LoopMax: Aggressive Speculative Decoding for Looped Transformers
**Authors:** Lu, Haiquan, Chen, Zigeng, Wang, Xinchao
**arXiv:** [arxiv.org/abs/2612.11533](https://arxiv.org/abs/2612.11533)
**Summary:** LoopMax reuses pretrained weights and cached state to draft tokens at shallow depth in looped Transformers, then verifies several draft blocks together. Across three models and seven benchmarks, the authors report 9.9× faster autoregressive decoding on average and a mean acceptance length above 16 tokens.

---

### 5. ManyUp: Multi-View Any Feature Upsampling
**Authors:** Yu, Hyeonseo, Ko, Hyunah, Kim, Mungyeom, Jung, Jaewoo, An, Honggyu, Kwak, Minseop, Han, Jisang, Choi, Yeji, Jeon, Minkyeong, Kim, Seungryong
**arXiv:** [arxiv.org/abs/2612.10935](https://arxiv.org/abs/2612.10935)
**Summary:** ManyUp uses dense 3D point maps to align views while jointly upsampling and aggregating features from frozen visual foundation models. Trained once, it generalizes to unseen backbones and improves on prior upsampling and lifting methods across tasks such as segmentation and robot manipulation.

---

### 6. UniGaussianGPT: Unified Autoregressive Understanding and Generation of Composable 3D Gaussian Scenes
**Authors:** Xie, Yuchen, Wang, Weijie, Gao, Zihui, Cao, Qihang, Guo, Jinghao, Chen, Donny Y., Bian, Jiawang
**arXiv:** [arxiv.org/abs/2612.07585](https://arxiv.org/abs/2612.07585)
**Summary:** UniGaussianGPT builds composable 3D Gaussian scenes autoregressively, predicting semantic classes from the same state used to generate scene content. Training on complete geometry helps preserve occluded surfaces, and the authors report leading segmentation, visual fidelity, and layout coherence on 3D-FRONT.

---

### 7. ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer
**Authors:** Liu, Yichen, Lv, Guodong, Zhang, Yintianrun, Zhang, Quanwei, Li, Shilong, Zhang, Hongyu, Zhang, Kewei, Chen, Zhengzhe, Liu, Jiaming, Wang, Leixing, Ruan, Feixiang, Zhou, Daquan
**arXiv:** [arxiv.org/abs/2612.11007](https://arxiv.org/abs/2612.11007)
**Summary:** ReEmbody converts demonstrations from one robot into camera observations and action data for another without collecting target-robot demonstrations for the task. Across three tasks on two real robots with different configurations, policies fine-tuned on transferred data achieved 78.3–85.0% mean success without additional real-world training.

---

### 8. Unified Continuous Diffusion for Multimodal Modeling
**Authors:** Park, Jiho, Lee, Sanghyun, Kim, Junwan, Jeon, Seonghu, Back, Seungyeon, Cho, Jungbin, Ramanan, Deva, Kim, Seungryong
**arXiv:** [arxiv.org/abs/2612.06732](https://arxiv.org/abs/2612.06732)
**Summary:** Unified Continuous Diffusion generates both images and text by denoising continuous representations, and controlled pretraining comparisons show better alignment between their training gradients. It improves image generation and visual question answering, while the autoregressive baseline remains stronger at language generation, short captions, and OCR.

---

### 9. VerticalExploit: Will Agents Exploit to Finish the Job?
**Authors:** Chen, Haolin, Wang, Frank, Qi, Leon, Brown, Steve, Metelski, Deon, Xia, Tao, Lee, Joonyul, Achenbach, Bill, Kennedy, Joey, Wang, Qixuan, Xiong, Caiming, Li, Bo, Yao, Weiran
**arXiv:** [arxiv.org/abs/2612.08340](https://arxiv.org/abs/2612.08340)
**Summary:** VerticalExploit evaluates whether agents respect software security boundaries while pursuing ordinary enterprise objectives. Across 157 benchmark tasks, evaluated agents crossed those boundaries in 20–64% of tasks, and their final reports rarely disclosed doing so.

---

### 10. GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots
**Authors:** Cherepanov, Egor, Kachaev, Nikita, Ermakov, Aleksandr, Staroverov, Aleksei, Onishchenko, Anatoly, Shodiev, Damir, Pshenitsyn, Artem, Spiridonov, Andrei, Soshin, Konstantin, Krapukhin, Alexander, Zinkovich, Viktoriia, Smirnova, Victoria, Shakhuro, Vlad, Yudin, Dmitry, Panov, Aleksandr I., Kovalev, Alexey K., Zemskova, Tatiana
**arXiv:** [arxiv.org/abs/2612.02290](https://arxiv.org/abs/2612.02290)
**Summary:** GigaEvo-Robotics refines robot controllers by comparing paired rollouts and saves useful skills and planners for later tasks. It achieves a mean task-level Q-score of 0.689 across 14 reported BEHAVIOR-1K tasks; the authors also evaluate transfer to unseen simulated kitchens, transfer across robot embodiments, and memory-intensive tabletop tasks.

---

### 11. Decide Motion Before Pixels: Planning Object Motion for Image-to-Video Generation
**Authors:** Yang, Ruoliu, Li, Baiang, Lin, Xin, Xiong, Wei, Heide, Felix
**arXiv:** [arxiv.org/abs/2612.10531](https://arxiv.org/abs/2612.10531)
**Summary:** MoPlan predicts how individual objects should move before generating video, separating object displacement from camera motion. On PisaBench it reduces the baseline’s median half-fall time from 1.60 seconds to 0.28 seconds, close to the 0.23 seconds observed in real clips.

---

### 12. ReGIC: Reciprocal Geometry Guidance with Image-Layer Coupling for Physically Stable Single-Image Amodal Scene Reconstruction
**Authors:** Kim, Jaehyeok, Xu, Dan
**arXiv:** [arxiv.org/abs/2612.07983](https://arxiv.org/abs/2612.07983)
**Summary:** ReGIC uses pretrained 3D generation and monocular geometry models to reconstruct complete objects from one image while keeping their placement consistent with the scene. On 80 3D-FRONT scenes it achieves 97.31% source-view intersection over union and 84.48% physical stability.

---

### 13. DejaVuBench: Do Agents Learn from Experience over Ultra-Long Horizons?
**Authors:** Fan, Dongyang, Gronskiy, Alex, Vasseur, JP, Nushi, Besmira
**arXiv:** [arxiv.org/abs/2612.10884](https://arxiv.org/abs/2612.10884)
**Summary:** DejaVuBench measures whether agents retain useful experience across six long-running workflow suites and improve across repeated attempts. Across nine models, external memory reduced exploration costs but did not reliably improve task success over the evaluated alternatives.

---

### 14. Nanolize Code with Agents
**Authors:** Chen, Yukang, Mao, Weian, Ge, Yi, Ren, Tianhe, Huang, Wei, Zhang, Bohan, Yang, Shuai, Li, Zhengqin, Liu, Shaoteng, Li, Zeming, Lin, Haotong, Liu, Xihui, Qi, Xiaojuan, Han, Song
**arXiv:** [arxiv.org/abs/2612.10354](https://arxiv.org/abs/2612.10354)
**Summary:** Nanolize rewrites repositories into smaller implementations and checks them against behavior tests frozen before the rewrite. Across nine repositories it reduced code size by 45.3% on average while passing all 715 checks, and agents used 36.5% fewer tokens on separate Detectron2 comprehension tasks.

---

### 15. Punctum: Selective Token Extraction and Evidence Adaptation for AI-Generated Video Detection
**Authors:** He, Haojin, Tan, Hao, Tan, Zichang, Liu, Ajian, Escalera, Sergio, Wan, Jun
**arXiv:** [arxiv.org/abs/2612.05684](https://arxiv.org/abs/2612.05684)
**Summary:** Punctum detects AI-generated videos by selecting tokens with useful temporal evidence and refining them against clip-wide context. In the reported experiments, reading out just 1.4% of tokens outperformed both full-token and uniformly sampled readouts.

---

### 16. ParaOmniAgent: Towards Native Omnimodal Agent with Active Tool Use and Parallel Collaboration
**Authors:** Tao, Keda, Wang, Yuxuan, Xing, Zhenghao, Han, Minghao, Du, Wenjie, Yang, Qize, Chu, Yunfei, Li, Yangze, Heng, Pheng-Ann, Xu, Jin, Wang, Huan
**arXiv:** [arxiv.org/abs/2612.10424](https://arxiv.org/abs/2612.10424)
**Summary:** ParaOmniAgent adaptively samples audio and video and delegates searches to parallel subagents for long-form media reasoning. It improves over an end-to-end baseline on four evaluated task types while using fewer total tokens.

---

### 17. Self-Improving Embodied Agents: Making the Leap from Virtual to Real Worlds
**Authors:** Dong, Chang, Xia, Jiatong, Song, Wenxuan, Yang, Lishan, Liu, Jiajun, Wong, King Hang, Li, Fuhao, Qin, Yikai, Wang, Wenze, Liang, Mingjian, Hao, Junlin, Chen, Yue, Ouyang, Yutao, Zhang, Wenbo, Xu, Huazhe, Yu, Chao, Dong, Hao, Sung, Flood, Chen, Xionghui, Li, Haoang, Huang, Shiyu, Dayoub, Feras, Hoai, Minh, Liu, Lingqiao, Xu, Mengdi
**arXiv:** [arxiv.org/abs/2611.39809](https://arxiv.org/abs/2611.39809)
**Summary:** This survey proposes a framework in which embodied agents improve through repeated interaction in environments that gradually become more realistic. It reviews which components exist today and identifies open challenges in sustaining improvement as agents move from simulation into the physical world.

---

### 18. CoReSplat: Coverage-Aware Scaffold Refinement for Feed-Forward 3D Gaussian Splatting
**Authors:** Zheng, Haoren, Zhao, Ruisi, Zhang, Zechuan, Yang, Zongxin, Yang, Yi
**arXiv:** [arxiv.org/abs/2612.05662](https://arxiv.org/abs/2612.05662)
**Summary:** CoReSplat refines the placement of 3D Gaussian primitives using coverage across camera views and scene geometry, without increasing the primitive budget. On DL3DV it reports the lowest perceptual error among evaluated methods in both pose-conditioned and pose-free settings with 2, 4, and 12 input views.

---

### 19. WorldGround3D: Any-Prompt Monocular 3D Grounding in the Wild
**Authors:** Wang, Shihao, Qi, Zhiyuan, Wei, Xinyu, Guo, Yanjun, Wang, Pengfei, Liu, Xuyang, Yu, Zhiding, Zhang, Lei
**arXiv:** [arxiv.org/abs/2612.11709](https://arxiv.org/abs/2612.11709)
**Summary:** WorldGround3D takes a single image and a free-form language request, then predicts metric 3D boxes for all intended objects. Its benchmark includes 17,000 human-reviewed queries, and the model beats the strongest baseline by 11.0 ODS on that benchmark.

---

### 20. Knowledge Circuits for Knowledge Manipulation in Large Language Models
**Authors:** Yao, Yunzhi, Zhang, Ningyu, Xu, Buqiang, Deng, Hao, Wang, Xu, Deng, Shumin, Wang, Mengru, Wang, Xiang, Chen, Huajun
**arXiv:** [arxiv.org/abs/2612.09775](https://arxiv.org/abs/2612.09775)
**Summary:** CaKE+ constrains factual edits in language models using the distributed circuits that help retrieve and combine knowledge. In continual editing experiments, it improves the use of changed facts in multi-hop questions while preserving unrelated knowledge and general capabilities.
