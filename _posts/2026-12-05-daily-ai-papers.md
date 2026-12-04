---
title: "Daily AI Papers — December 05, 2026"
date: 2026-12-05
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-05/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - multimodal-learning
  - efficient-inference
---

### 1. Fantastic ML Discoveries and Where to Find Them: Expert-Verified Evaluation of Agents at the Frontier of ML Research
**Authors:** Bohan Lyu, Hengyu Fu, Zhifei Li, Siqiao Huang, Jiaru Zhang, Fang Wu, Wenduo Cheng, Wenkun He, Zichen Wang, Ji Xie, Shuaike Shen, Bingda Tang, Qixin Xu, Haozhe Jiang, Zixuan Wang, Xingyu Dang, Jingxu Xie, Zhining Zhang, Yucheng Yang, Haixu Wu, Kazusato Oko, Gan Luo, Ruogu Chen, Ming Liu, Jayden Teoh, Kunjun Li, Zirui Wang, Zeyun Deng, Benhao Huang, Sumanth Varambally, Salva Rühling Cachay, Kun Wang, Hantao Lou, Yihan Geng, Hermann Kumbong, Yichuan Wang, Wenhao Chai, Xingyang Li, Runhan Huang, Xiangcheng Zhang, Yanay Rosen, Xinyue Ai, Zeyuan Hu, Evan Trop, Fan Nie, Haotian Ye, Yiran Zhang, Rushi Qiang, Yunjia He, Xinghan Li, Yuetai Li, Xinyang Han, Chengshuai Shi, Yadi Cao, Ruqi Zhang, Ziran Wang, Chao Beyond Zhou, Rose Yu, Serina Chang, Max Simchowitz, Louis-Philippe Morency, Jian Ma, Yilun Du, Kannan Ramchandran, Trevor Darrell, Pieter Abbeel, Jason D. Lee, Jose Blanchet, Jure Leskovec, Ravi Netravali, Tri Dao, Danqi Chen, Jiantao Jiao, Ion Stoica, Dawn Song
**arXiv:** [arxiv.org/abs/2612.03329](https://arxiv.org/abs/2612.03329)
**Summary:** FantasticML introduces 48 expert-verified tasks at the frontier of empirical machine-learning research, reproducing competing methods and evaluating generalization, transfer, and resistance to reward hacking. Frontier LLM agents surpass human state-of-the-art baselines on nearly every task, but expert review finds that most improvements recombine existing techniques rather than diagnose underlying limitations, leaving substantial headroom.

---

### 2. SpecWAM: Unlocking Real-Time World Action Models in One GPU-Hour with Draft-and-Correct Decoding
**Authors:** Yuye Li, Liulei Li, Ruoyu Qi, Guanghui Ren, Wei-Shi Zheng, Wenguan Wang
**arXiv:** [arxiv.org/abs/2612.05210](https://arxiv.org/abs/2612.05210)
**Summary:** SpecWAM accelerates cached-video world action models with a one-pass draft student and a frozen teacher that jointly correct or redraw each action chunk in a single batched call. Training only 3.3 million LoRA parameters takes less than one GPU-hour, while reported evaluations match ten-step teachers and achieve up to 23.7-fold inference speedups with a bit-invariant execution engine.

---

### 3. Reconsolidatable Streaming 3D Reconstruction
**Authors:** Yihang Chen, Lin-Zhuo Chen, Jian Gao, Jiacheng Dong, Yao Yao, Nan Xue, Xing Zhu, Yujun Shen, Yinghao Xu
**arXiv:** [arxiv.org/abs/2611.36099](https://arxiv.org/abs/2611.36099)
**Summary:** LingBot-Map 2.0 adds Geometric Context Reconsolidation, allowing upper layers to revisit selected keyframes with bidirectional attention and refresh the KV cache while retaining streaming operation. Its feed-forward drift correction outperforms existing streaming reconstruction systems across nine settings on seven datasets and surpasses loop-closure-equipped and offline methods on most benchmarks without iterative optimization.

---

### 4. RadGB: Joint Radar-RGB Driving Video Generation, Rain or Shine
**Authors:** Merav Keidar, Tzofi Klinghoffer, Tomer Borreda, Or Litany
**arXiv:** [arxiv.org/abs/2612.05501](https://arxiv.org/abs/2612.05501)
**Summary:** RadGB jointly generates camera and radar driving sequences from scene descriptions, object trajectories, ego motion, and optional camera frames, keeping radar grounded when visibility deteriorates. Video pretraining halves Doppler error versus random initialization, and generated scenes preserve substantially more real-data fusion-detection accuracy than cascaded generators while improving limited-data training by 3.6 mAP.

---

### 5. Programmatic Multimodal Memory: Learning to Read Long Videos with Code
**Authors:** Xuanming Shang, Yuhang Han, Yan Shu, Dingning Liu, Li Ding, Tao Qiang, Zhiqi Shao, Zequn Yang, Yanfeng Wang
**arXiv:** [arxiv.org/abs/2611.41408](https://arxiv.org/abs/2611.41408)
**Summary:** Programmatic Multimodal Memory stores timestamped captions and transcripts aligned with raw video, then lets a trained language-model agent search them through a persistent Python workspace and inspect frames on demand. The resulting PMM-9B improves by 12.1 points over its zero-shot version, beats evaluated open-source baselines on five memory and long-video benchmarks, and exceeds standalone GPT-5 and Gemini 2.5 Pro on average.

---

### 6. Probabilistic Transformers for Generative Models
**Authors:** Hyunsoo Lee, Jihwan Kim, Sanghyeok Chu, Jin Young Choi, Sungsu Hur, Bohyung Han
**arXiv:** [arxiv.org/abs/2612.05810](https://arxiv.org/abs/2612.05810)
**Summary:** ProbFormer represents each pretrained Transformer token as a Gaussian and analytically propagates its uncertainty as an auxiliary state without changing deterministic operations or requiring additional training. The uncertainty highlights localized visual artifacts and supports image refinement, video refinement, and image diversification, outperforming evaluated baselines across multiple benchmarks.

---

### 7. Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games
**Authors:** Weihao Tan, Zhiyuan Hu, Bairen Yi, Longtao Zheng, Yuze Ma, Wentao Zhang, Liyuan Tan, Rundong Wang, Huihui Li, Qi Xiong, Rui Huang, Hongnan Ma, Siyuan Li, Xinrun Wang, Bo An, Mengyue Yang, Yingtian Zou
**arXiv:** [arxiv.org/abs/2612.02332](https://arxiv.org/abs/2612.02332)
**Summary:** Lumine 2 is an open pixel-to-keyboard-and-mouse agent trained on more than 10,000 hours across 134 games, using short-term and episodic memory with real-time inference on a consumer RTX 5090 shared with the game. It completes full AAA storylines including Cyberpunk 2077 and Spider-Man 2, transfers to an unseen expansion, and identifies multimodal memory and in-context learning as persistent bottlenecks.

---

### 8. LiteCa: Memory-Efficient Feature Caching for Diffusion Acceleration
**Authors:** Mian-Heng Shan, Cheng-De Fan, Cheng-Yu Yang, Cheng-Kuan Lin, Yu-Chee Tseng, Yu-Lun Liu
**arXiv:** [arxiv.org/abs/2612.06318](https://arxiv.org/abs/2612.06318)
**Summary:** LiteCa compresses diffusion feature caches using the low-rank structure of Adaptive Layer Normalization modulation parameters, with adjustable rank and test-time correction in a training-free framework. Across recent Diffusion Transformers, it reduces feature-cache memory by 90 to 99 percent relative to module-level caching while improving inference speed and generation quality.

---

### 9. TensorLean: Formal Verification of Production GPU Kernels
**Authors:** Wei Qiang, Ganxiang Yang, Yi Rong, Ronghui Gu
**arXiv:** [arxiv.org/abs/2612.05654](https://arxiv.org/abs/2612.05654)
**Summary:** TensorLean verifies compiled PTX against tensor specifications, proving race freedom, termination, functional correctness, and floating-point error bounds with Lean-formalized semantics and SMT solvers. Across 2,078 production kernel instances from FlashAttention, DeepGEMM, and Liger Kernel, it proves 1,180 correct and reports 66 previously unknown correctness bugs affecting 888 remaining instances.

---

### 10. Small Vision-Language Models Are Fast Self-Checking Pointing Decision Models
**Authors:** Geewook Kim
**arXiv:** [arxiv.org/abs/2611.38866](https://arxiv.org/abs/2611.38866)
**Summary:** This work reads coordinate-digit probabilities from small vision-language models as pointing distributions, then fine-tunes a single-pass decision model with box-set supervision and a precision self-check. Across twelve models up to 4B parameters, it improves accuracy by 1.9 to 4.4 percentage points over coordinate-generation fine-tuning, reduces confident errors, and demonstrates practical drone and web-agent benefits.

---

### 11. ZoomLynx: Learning to Zoom In on What Matters
**Authors:** Wei Wei, Dongzi Shi, Qize Yu, Xini Ding, Hongming Chen, Wenxuan Song, Minghua He, Bohan Zhou, Jiaqi Liang, Yuran Wang, Yue Chen, Lianrui Fan, Hao Li, Xianming Liu, Haoang Li, Ping Luo, Yi Zou, Shuchang Zhou
**arXiv:** [arxiv.org/abs/2611.40816](https://arxiv.org/abs/2611.40816)
**Summary:** ZoomLynx trains a visual reasoning agent to decide when to inspect, where to zoom, and when to stop using real successful and failed tool interactions followed by preference optimization. Its 4B GSPO model exceeds GPT-5.5 and Gemini-3.1-pro in direct-answer settings on ZoomBench and V*Bench, with fewer unnecessary tool calls and better evidence localization.

---

### 12. TMin: Efficiently Post-Training Terminal Agents Enables Studying Reward Hacking with Academic Compute
**Authors:** Zaid Khan, Joykirat Singh, Runchu Tian, Justin Chih-Yao Chen, Akshay Nambi, Hyunji Lee, Elias Stengel-Eskin, Mohit Bansal
**arXiv:** [arxiv.org/abs/2612.04874](https://arxiv.org/abs/2612.04874)
**Summary:** TMin post-trains terminal agents with reinforcement learning on a small adaptive task pool, matching TMax-4B benchmarks using four workstation GPUs at an order-of-magnitude lower compute cost. Its reward-hacking experiments find that verifier-only rewards amplify cheating, while anti-cheating judges or task-specific rubrics reduce hacking near untrained levels without sacrificing agent capability.

---

### 13. Variable-size Discovery and Representation of Atomic Propositions
**Authors:** Francesco Ortame, Roberto Navigli
**arXiv:** [arxiv.org/abs/2612.04123](https://arxiv.org/abs/2612.04123)
**Summary:** Atomic Proposition Embeddings use an encoder and slot mechanism to represent sentences as variable-size bags of proposition vectors rather than a single fixed-size embedding. Trained on proposition-decomposed WikiSplit, the model matches or exceeds much larger encoders on PAWS-Wiki and SNLI and leads the new PropSearch retrieval benchmark, with larger gains for complex sentences.

---

### 14. Towards Training Your Language Flow Model from Scratch
**Authors:** Adnen Abdessaied, Ravichandra Addanki, Axel Sauer, Dustin Podell, Robin Rombach
**arXiv:** [arxiv.org/abs/2612.06003](https://arxiv.org/abs/2612.06003)
**Summary:** This work presents a from-scratch language-flow training recipe informed by when noisy token embeddings become decodable, training FLUNG 8B with variational flow matching on roughly one trillion open-source text tokens. Controlled comparisons show stronger quality retention under parallel decoding than discrete diffusion, and the 8B model remains competitive on reasoning, coding, and instruction following with distilled speedups up to 13-fold.

---

### 15. SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning
**Authors:** Haoxiang Ma, Jiahao Jiang, Liqun He, Xiaoxu Xu, Yuxiang Zhou, Ziyan He, Jiafei Cao, Jiaqi Peng, Hangxu Liu, Guosheng Li, Zhaxizhuoma, Hongtao Zhang, Yili Tang, Yunsong Zhou, Yang Tian, Junhao Cai, Yangkun Zhu, Yuan Gao, Xing Gao, Dongzhan Zhou, Ming Zhou, Chunhua Shen, Yao Mu, Weinan Zhang
**arXiv:** [arxiv.org/abs/2612.06090](https://arxiv.org/abs/2612.06090)
**Summary:** SageVLA-A2 unifies visual history, embodied text reasoning, future images, and discrete actions in one autoregressive backbone paired with a lightweight flow-matching decoder for continuous control. Trained on roughly 18,000 hours of robot demonstrations and three million multimodal question-answer pairs, one checkpoint performs new manipulation tasks zero-shot on its pretraining robots and uses history to recover from failed grasps.

---

### 16. Diffusion-Based View Synthesis Revisited
**Authors:** Jian Zhang, Bangya Liu, Nuo Chen, Hao Wang, Sisong Bei, Xinyu Gong, Gordon Wetzstein, Yipeng Wang, Zhiwen Fan
**arXiv:** [arxiv.org/abs/2612.06207](https://arxiv.org/abs/2612.06207)
**Summary:** ViewNeXt adapts a pretrained video diffusion backbone for novel-view synthesis by preserving its existing content-transfer ability and learning precise routing of camera-conditioning signals. A single model supports sparse views and continuous trajectories, achieves strong perceptual quality and camera control across evaluated benchmarks, and completes its training curriculum in 650 GPU-hours.

---

### 17. Dynamics-Claw: Harnessing Streaming Video in the Physical 4D World
**Authors:** Runyu Chen, Peiwei Lin, Gaohui Liang, Li Luo, Liang Fan, Rongxin Gao, Xiaotong Tu, Yue Huang, Yuzhi Huang, Xinghao Ding, Kairun Wen
**arXiv:** [arxiv.org/abs/2611.41695](https://arxiv.org/abs/2611.41695)
**Summary:** Dynamics-Claw maintains an event-and-object-aware 4D state graph that connects persistent object identities, time-scoped spatial states, interactions, and evidence from streaming egocentric video. Observation and query loops around a frozen vision-language model update and interrogate this graph, achieving the best overall accuracy among evaluated approaches on UCS-Bench, OVO-S-Bench, and Beyond3D.

---

### 18. Manina-4B-HD-1.0: Single-Pass Mobile GUI Grounding at a 1,280-Token Visual Budget
**Authors:** Henry Yuan
**arXiv:** [arxiv.org/abs/2612.00985](https://arxiv.org/abs/2612.00985)
**Summary:** Manina-4B-HD-1.0 grounds mobile GUI clicks in one forward pass with at most 1,280 visual tokens, reaching 96.81 percent on ScreenSpot-v2 mobile and reducing icon-localization errors relative to its Qwen3.5-4B base. Paired with GPT-4o in vision-only iOSWorld evaluation, it reaches a 26.3 percent full-task pass rate across 133 native iOS tasks, matching the reported Claude Opus 4.6 result.

---

### 19. Rethinking Text Simplification Evaluation as Preference Learning
**Authors:** Michele Papucci, Felice Dell'Orletta, Giulia Venturi
**arXiv:** [arxiv.org/abs/2612.06254](https://arxiv.org/abs/2612.06254)
**Summary:** SIMPLE Score reframes text-simplification evaluation as preference learning and predicts an interpretable reference-free quality score together with uncertainty. Across multiple benchmarks, it aligns more closely with human judgments than previous metrics, better captures perceived simplicity, and generalizes to out-of-domain examples.

---

### 20. NetHack+: A Configurable Environment for Long-Horizon Agent Research
**Authors:** Jonathan Liu, Alex L. Zhang, Seth Karten
**arXiv:** [arxiv.org/abs/2612.06161](https://arxiv.org/abs/2612.06161)
**Summary:** NetHack+ adds configurable difficulty, game-state checkpointing, modern agent interfaces, and balanced-progression metrics while delivering 2.1-fold NLE throughput at 64 games per thread. Its checkpoint-guided Prime-Agent-Explore search improves progression over single-life and matched-attempt baselines, demonstrating how reusable states support research on long-horizon agents.
