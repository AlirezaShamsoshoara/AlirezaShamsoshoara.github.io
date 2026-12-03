---
title: "Daily AI Papers — December 03, 2026"
date: 2026-12-03
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-03/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - multimodal-generation
  - reinforcement-learning
---

### 1. EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments
**Authors:** Chengyang Li, Bai Xu, Chi Su, Anqi Li, Haowen Sun, Kui Wu, Li Lin, Yiming Shi, Jinshan Ren, Fengrui Tian, Chenhao Li, Maximilian Schmitz, Zhiyang Dou, Zhen Wu, Zihan Wang, Shuangyu Xie, Kaiyuan Chen, Yuxin Chen, Thomas Tian, Boris Ivanovic, Yi Ru Wang, Kolento Hou, Yuxuan Kuang, Xiangtong Yao, Yi Xie, Jiahui Lei, Wentao Zhu, Yizhou Wang, Yueqi Duan, Mingsheng Long, Mingyu Ding, Alois Knoll, Jan Peters, Danica Kragic, Aude Billard, Robert Katzschmann, Dhruv Shah, Wojciech Matusik, Marco Pavone, Abhishek Gupta, Dieter Fox, Masayoshi Tomizuka, Ken Goldberg, Jitendra Malik, Zhaoshuo Li, C. Karen Liu, Jiajun Wu, Jianfei Yang, Shuran Song, Linxi "Jim" Fan, Ming-Yu Liu, Pieter Abbeel, Jialong Wu, Fangfu Liu, Jiangran Lyu
**arXiv:** [arxiv.org/abs/2612.04362](https://arxiv.org/abs/2612.04362)
**Summary:** EmbodiVerse benchmarks open-world physical intelligence with 1,000 tasks across 143 embodiments, including missing configuration information and sensor or actuator faults. Experiments show emerging embodiment awareness in frontier models but continuing difficulty converting that understanding into reliable contact control and dynamic stabilization.

---

### 2. Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model
**Authors:** Yiqian Zhang, Xiangzhao Hao, Yi Song, Yichen Zhang, Zhenyu Zhang, Shijie Wang, Jiaxu Miao, Shuohuan Wang, Jun Yu, Junchi Yan
**arXiv:** [arxiv.org/abs/2612.03216](https://arxiv.org/abs/2612.03216)
**Summary:** Beers extends a pretrained vision-language model into a unified model for understanding, image generation, and editing through direct RGB prediction, without a separate diffusion backbone or auxiliary VAE. A dimension bottleneck, pixel-prediction head, and progressive reconstruction/editing training deliver leading reported generation performance among similarly sized unified models while largely preserving visual understanding.

---

### 3. DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models
**Authors:** Zhenglin Cheng, Peng Sun, Jun Xie, Jiacheng Liu, Jiaming Liu, Jiaqi Wang, Tao Lin
**arXiv:** [arxiv.org/abs/2612.03900](https://arxiv.org/abs/2612.03900)
**Summary:** DiffusionPOND performs online reinforcement learning for few-step generators by using black-box rewards to separate positive and negative rollout distributions and improve the policy through distribution matching. Experiments span image, video, joint audio-video, and autoregressive generation, including a reported 20.1% improvement in Gemini-judged video quality over a four-step Wan2.1-14B initialization.

---

### 4. Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding
**Authors:** Woojeong Jin, Ho-Deok Jang, Inwoong Lee, Taeoh Kim, Dongyoon Wee, Minho Shim, Seungryong Kim
**arXiv:** [arxiv.org/abs/2612.04349](https://arxiv.org/abs/2612.04349)
**Summary:** Quartet4D constructs question-aligned relative trajectories so multimodal language models receive motion evidence from the perspective needed to answer a 4D question. Controlled studies and evaluations on DSI-Bench and VLM4D show stronger results than world-coordinate trajectories and consistent improvements over geometry-enhanced models.

---

### 5. 3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities
**Authors:** Yifan Yang, Bohan Zeng, Kaixin Zhu, Tianqi Xiao, Yuanyi Yan, Jinhang Liu, Dongge Yu, Zhou Liu, Chengyu Shen, Zeli Su, Mingkun Chang, Daili Hua, Zihao Wu, Yifan Dai, Yuran Wang, Chengzhuo Tong, Hao Liang, Xiaochen Ma, Ruichuan An, Zhen Hao Wong, Mingrui Chen, Yang Shi, Hongcheng Gao, Heng Chang, jinhaozhang, Tianyi Bai, Zeno Zeng, Penghao Zhao, Yuanbo Peng, Key Zhang, Qihui Zhao, Wentao Zhang
**arXiv:** [arxiv.org/abs/2612.01413](https://arxiv.org/abs/2612.01413)
**Summary:** 3AGameFactory-GameBench evaluates complete game production through white-box construction, standalone asset generation, and playtesting with refinement, while retaining the integrated game as the final target. Experiments find weak reference consistency and uneven white-box quality, showing that strong individual assets do not ensure a playable finished game.

---

### 6. Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning
**Authors:** Kehan Li, Kun Xiang, Zesen Cheng, Pengchong Qiao, Minghao Zhu, Bohan Hou, Xin Li, Minghua Zeng, Siteng Huang, Yaxi Zhao, Xu Wang, Siheng Li, Chengju Liu, Jianfei Yang, Deli Zhao, Mingxiu Chen
**arXiv:** [arxiv.org/abs/2612.02557](https://arxiv.org/abs/2612.02557)
**Summary:** Neso trains 27B and 4B robot-use agents to issue end-effector commands directly, using simulated reinforcement learning with a tree-structured curriculum, verifiable progress, context annealing, and rollout distillation. Reported LIBERO-Spatial success rises from 0.2% to 70.6% for the 27B model and reaches 71.6% for the 4B model, with the larger model also succeeding in 12 of 40 trials on unseen real-robot tasks.

---

### 7. WAMderer: Spatially Grounded World-Action Model for Coherent Traversals
**Authors:** Siyoon Jin, Dahyun Chung, Deokhwa Kim, Kwonyoung Kim, Seungryong Kim, Somi Jeong
**arXiv:** [arxiv.org/abs/2612.04359](https://arxiv.org/abs/2612.04359)
**Summary:** WAMderer jointly generates camera motion and visual observations using image-aligned camera-ray tokens, shared spatiotemporal positions, and an auxiliary depth branch. Goal-relative supervision and a geometry-guided consistency loss improve video-action coherence, with experiments reporting stronger performance across most metrics on synthetic and unseen real-world benchmarks.

---

### 8. DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory
**Authors:** Min-Seop Kwak, Hyelin Nam, Yunhao Luo, Praveen Abbaraju, Subrata Kumar Kundu, Seungryong Kim, Jeong Joon Park
**arXiv:** [arxiv.org/abs/2612.04169](https://arxiv.org/abs/2612.04169)
**Summary:** DriveBlox conditions driving-video diffusion on a code-defined blocks world built by a closed-loop coding agent, specifying both scene instances and the ego trajectory. Instance-level KV caching reuses tokens from complete observations at their projected locations, improving returning-vehicle identity consistency and motion control while attending to fewer tokens than frame-level caching.

---

### 9. PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization
**Authors:** Chenxing Jiang, Zihao Yang, Zhaohai Li, Xinyu Fang, Shifeng Liu, Songtao Jiang, Shuming Liu, Xin Zhou, Zongchuang Zhao, Zichao Nie, Sibo Song, Sirui Zhao, Bang Zhang, Yawen Zeng, Shaofeng Zhang, Dayiheng Liu, Fei Huang, Yu Cheng, Bo Zheng, Xiaoyong Zhu, Houwen Peng, Zhibo Yang
**arXiv:** [arxiv.org/abs/2612.02018](https://arxiv.org/abs/2612.02018)
**Summary:** PrevisWorld evaluates agentic video creation through 205 tasks at three 3D proxy levels: spatial blockouts, articulated actions, and detailed part geometry. Evidence-grounded evaluations of eight code agents and six video models trace failures from executable Blender scenes through reference conditioning to final task fulfillment.

---

### 10. WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation
**Authors:** Shaobin Zhuang, Zhipeng Huang, Canmiao Fu, Xiaoqiang Zhou, Hao Lu, Ying Zhang, Chen Li, Jing Lyu, Yali Wang
**arXiv:** [arxiv.org/abs/2612.01618](https://arxiv.org/abs/2612.01618)
**Summary:** WeGen2 unifies multimodal understanding and creation in native pixel space using an Asymmetrical Mixture-of-Transformer architecture and progressive heterogeneous training. With 61B total and 7B activated parameters, it reports top-tier performance across 11 generation and editing benchmarks and demonstrates complex commercial creation applications.

---

### 11. MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution
**Authors:** Litong Liu, Tianxin Wei, Yuanchen Bei, Sikai Cheng, Xuying Ning, Zihao Li, Zhining Liu, Jiaru Zou, Haonan Wang, Zhenrui Yue, Dongqi Fu, Jianhui Sun, Haixu Ma, Yao Zhang, Qifei Wang, Ruiyi Li, Serena Li, Xiangjun Fan, Bo Peng, Weiwei Li, Lizhu Zhang
**arXiv:** [arxiv.org/abs/2611.36706](https://arxiv.org/abs/2611.36706)
**Summary:** MemRSI trains multimodal personal-memory agents with supervised learning and state-conditioned GRPO, then recursively revises the training harness in response to diagnosed failures. It reports an 8.6-point average judge-score improvement over the strongest controlled baseline across three long-term memory benchmarks, with gains extending to unseen settings and multiple model sizes.

---

### 12. fwDiT: Boosting Diffusion Transformers with Cross-Step Feature Forwarding
**Authors:** Daniel Gilo, Noam Rotstein, Or Litany
**arXiv:** [arxiv.org/abs/2612.02632](https://arxiv.org/abs/2612.02632)
**Summary:** fwDiT forwards late-layer features between diffusion sampling steps through a trainable projector and a LoRA adapter on a frozen pretrained model. About two epochs of fine-tuning reduce unguided ImageNet FID from 8.67 to 1.74 for SiT-XL/2 and from 6.00 to 1.36 for REPA, outperforming the pretrained models with classifier-free guidance at matched sampling budgets.

---

### 13. JeVLM: System 1.5 Made Easy for VLMs
**Authors:** Shihua Zhang, Haiquan Lu, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.04177](https://arxiv.org/abs/2612.04177)
**Summary:** JeVLM turns a single frozen vision-language model into an adaptive reasoner by interleaving a fast Pilot mode with a deliberate Jet mode, without additional training or auxiliary models. Pilot controls reasoning duration and visual evidence while Jet updates the reasoning trace, yielding competitive visual-benchmark performance with substantial reported speedups.

---

### 14. VERVE: Verified Visual Search
**Authors:** Rui Xiao, Yiran Huang, Stephan Alaniz, Zeynep Akata
**arXiv:** [arxiv.org/abs/2612.00589](https://arxiv.org/abs/2612.00589)
**Summary:** VERVE benchmarks visual search with matched positive and negative queries to expose failures to recognize that a requested target is absent. Its GRPO-based verification training reduces hallucinations across six benchmarks while staying competitive on eight perception benchmarks, with a trained Qwen3.5-9B reporting a 13.8% advantage over Gemini-3.7-Flash on VERVE-MCQ.

---

### 15. KEEP: Dynamic Expert Sparsification for Mixture-of-Experts Models
**Authors:** Maximilian Kleinegger, Dan Alistarh
**arXiv:** [arxiv.org/abs/2611.36547](https://arxiv.org/abs/2611.36547)
**Summary:** KEEP uses full-model prefill routing and a lightweight calibrated predictor to select request-specific experts for decoding, with a serving engine distributing retained weights across GPU, host memory, and disk. Across three MoE models ranging from 35B to 749B parameters, it reports at least 99% of dense accuracy at 50% sparsity and 90-97% at 75% sparsity, alongside decoding-throughput gains of up to three times over compared engines.

---

### 16. PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing
**Authors:** Cheng Cui, Zhichao Liu, Yubo Zhang, Mengjie Wang, Jiyu Zhuang, Yizhan Huang, Changda Zhou, Yannian Fu, Qunyi Xie, Xiaolong Ma, Hongbin Zhang, Yi Yang, Lei Jia
**arXiv:** [arxiv.org/abs/2612.04209](https://arxiv.org/abs/2612.04209)
**Summary:** PaddleOCR-VL-1.8 retains a 0.9B recognition model while adding quadrilateral layout prediction, page rectification, reading-order modeling, and rebuilt data for rare scripts and complex content. It reports 97.44 on OmniDocBench v1.6 and 4.34 parsed pages per second on a single A100, leading the specialized and general-purpose systems evaluated in the paper.

---

### 17. WASP: Continual Weight Adaptation for Streaming LLM Personalization
**Authors:** Linxi Xie, Chonghua Liao, Mengxuan Wu, Guandao Yang, Zhangyang Wang, Kai Wang
**arXiv:** [arxiv.org/abs/2611.30134](https://arxiv.org/abs/2611.30134)
**Summary:** WASP learns a shared recurrent hypernetwork that extracts preferences from raw interactions and generates personalized LoRA adapters in a single forward pass. Updating a compact user representation avoids reprocessing full histories and supports sustained personalization under fixed compute and storage budgets in chronological-stream experiments.

---

### 18. Rover: Interaction-Preserving Video Reshooting
**Authors:** Chaoyue Song, Tianshi Cao, Kangxue Yin, Shengyu Huang, Tianchang Shen, Zan Gojcic, Fayao Liu, Guosheng Lin, Jiawei Ren
**arXiv:** [arxiv.org/abs/2612.04354](https://arxiv.org/abs/2612.04354)
**Summary:** Rover preserves object contact, motion, and state when reshooting videos from new viewpoints, using a fine-tuned diffusion model and ObjAlive, a collection of 13,500 filtered generated videos. Blinded human evaluation gives it 71.6% of interaction-fidelity votes on held-out human-object videos and 63.6% on robotic manipulation, with generalization achieved without robot-specific fine-tuning.

---

### 19. EvoMA: Evolving Entity Memory Agent for Consistent Long Video Generation
**Authors:** Yifei Jia, Pengjun Fang, Yazhou Xing, Jingyi Fa, Junhong Ruan, Runtao Liu, Yingqing He, Yaguang Wu, Xiangjun Huang, Qifeng Chen
**arXiv:** [arxiv.org/abs/2612.00098](https://arxiv.org/abs/2612.00098)
**Summary:** EvoMA separates persistent entity identities from evolving states in structured memory that a vision-language agent updates and retrieves during long-video generation. Visually verified memory operations and reinforcement learning improve identity consistency and state alignment in long and interactive video experiments.

---

### 20. Synchro: Learning a Unified Video World Model with View-Time Autoregression
**Authors:** Zun Wang, Yicong Hong, Chongjian Ge, Jialu Li, Sihui Ji, Yidong Huang, Hao Tan, Yang Zhou, Mohit Bansal
**arXiv:** [arxiv.org/abs/2612.04228](https://arxiv.org/abs/2612.04228)
**Summary:** Synchro unifies single-view, multi-view, and source-video world exploration by generating view-time chunks conditioned on shared observation memory. Sparse attention and distribution-matching distillation let a 1.3B model generate up to four views in real time, with reported consistency improvements and 60-second single-view rollouts despite training on clips no longer than 20 seconds.
