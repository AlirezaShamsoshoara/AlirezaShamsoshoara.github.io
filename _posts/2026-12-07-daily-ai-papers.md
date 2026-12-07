---
title: "Daily AI Papers — December 07, 2026"
date: 2026-12-07
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-07/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - ai-agents
  - world-models
  - embodied-ai
---

### 1. ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments
**Authors:** Ma, Yingpeng, Leng, Yifei, Huang, Yixin, Chen, Yurun, Song, Chiyu, Liu, Shudong, Zhao, Jianing, Shi, Pu, Yang, Xinyi, Li, Yafu, Yan, Jianhao, Luo, Yun, Kong, Dehan, Wong, Derek F.
**arXiv:** [arxiv.org/abs/2612.04464](https://arxiv.org/abs/2612.04464)
**Summary:** ORGWorld tests whether AI agents can complete a nine-hour workday across 56 simulated companies while following policies, tracking deadlines, and coordinating with simulated colleagues. Across 18 frontier models, the top model solved 69.6% of workdays, while 13 models solved fewer than 20%.

---

### 2. MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale
**Authors:** Lai, Xunhao, Zhang, Vito, Yang, Yufeng, Xu, Weiqi, He, Xiaoyu, Li, Xiaolong, Wu, Yanxi, Zhu, Haichao, Zhang, Qingliang, Chen, Da, Ma, Zihang, Han, Xingyi, Ao, Yulong, Zhu, Songquan, Hu, Jinkai, Pan, Zhaowu, Li, Zekun, Li, Jiayao, Ren, Ziyao, Xiong, Simin, Zhou, Jingkai, Sun, Haohai, Zhao, Pengyu
**arXiv:** [arxiv.org/abs/2612.07395](https://arxiv.org/abs/2612.07395)
**Summary:** MiniMax Sparse Attention 2 co-designs block selection, attention kernels, and context parallelism around the constraints of modern GPUs. In MiniMax-M4 it cuts per-token, per-layer KV cache size by 4× versus MiniMax-M3 and reports 4.48× and 8.00× the earlier sparse attention implementation's FP8 throughput for prefill and decoding, respectively.

---

### 3. CodeV: Taming Video Generation via Agentic Coding
**Authors:** Ji, Longbin, Li, Wenxue, Wang, Kaifei, Zhang, Yujia, Xu, Jiaqi, Li, Songlian, Li, Xiaodi, Wang, Le, Liu, Quande, Chen, Xi
**arXiv:** [arxiv.org/abs/2612.07890](https://arxiv.org/abs/2612.07890)
**Summary:** CodeV has coding agents build and refine spatiotemporal proxies that a diffusion model renders into photorealistic video. On benchmarks that combine action, camera, and scene-state constraints, it outperforms the tested open models and reports results comparable to leading closed models.

---

### 4. Toward Social World Models: Emergent Stories and Playable Cinematic Worlds
**Authors:** Zoooo Team, Zhang, Zeyu, Kong, Xianghao, Yang, Songlin, Huang, Longji, Li, Mingchen, Yang, Xuyi, Kwan, Hohin, Hou, Shiqin, Xie, Yudi, Huang, Siyu, Shen, Xuhuan, Chen, Eddy, Zhang, Lvmin, Rao, Anyi
**arXiv:** [arxiv.org/abs/2611.35062](https://arxiv.org/abs/2611.35062)
**Summary:** Zoooo-WM is a prototype social world model that tracks how autonomous characters' experiences and relationships evolve over time. Its explicit state controls and multi-agent interactions let people observe emerging stories from multiple perspectives or enter and influence them.

---

### 5. PokéWorld: Training Video World Models for an Hours-Long Role-Playing Game
**Authors:** Hwang, Minhyuk, Shin, Joonghyuk, Park, Jaesik
**arXiv:** [arxiv.org/abs/2612.07628](https://arxiv.org/abs/2612.07628)
**Summary:** PokéWorld trains video world models to preserve game state across hours of Pokémon Emerald play, using a benchmark that checks whether generated scenes reflect earlier choices. In closed-loop tests initialized from recorded gameplay, partner recall rises from 31% to 91% and the history score from 1% to 86% versus standard training with the same backbone and data.

---

### 6. 3AGameFactory-VFX: Recovering Executable Effect Trees from Text and Video
**Authors:** Yu, Dongge, Wang, Yuran, Zeng, Bohan, Zhu, Kaixin, Zhang, Sheng, Yang, Yifan, Liu, Zhou, Hua, Daili, Dai, Yifan, Li, Bozhou, Wu, Zihao, Tong, Chengzhuo, Zeng, Kai, An, Ruichuan, Chen, Xinlong, Shi, Yang, Ding, Yue, Ji, Yiyan, Chang, Heng, Zhang, Yuanxing, Zhang, Wentao
**arXiv:** [arxiv.org/abs/2612.03822](https://arxiv.org/abs/2612.03822)
**Summary:** The authors represent visual effects as editable effect trees, which a deterministic executor compiles into native effects in Unreal Engine, Unity, or Godot. The evaluated model compiled and rendered every output in Unreal Engine, and fine-tuning recovered several times more held-out effect elements than the untuned model.

---

### 7. The True Teacher Is Data: Matching Diffusion Rollouts to Data Distributions
**Authors:** Jiang, Zeyu, Po, Lai Man, Hao, Yuying, Sun, Xinlong, Xu, Xuyuan, Gong, Guoping, Wang, Yexin, Chen, Xi
**arXiv:** [arxiv.org/abs/2612.05783](https://arxiv.org/abs/2612.05783)
**Summary:** DaRo fine-tunes image diffusion models by matching intermediate samples to target-image distributions without teacher predictions or reward models. Across three image generators, it reports better image quality than the tested teacher- and reward-based baselines and greater diversity than existing few-step models.

---

### 8. What Transfers to Action: Linking VLM Capabilities to VLA Performance
**Authors:** Yan, Pengyu, Zhu, Yichen, Wang, Kaixuan, Tang, Zecong, Xing, Shaojia, Liu, Yechi, Li, Haoran, Meng, Lingyi, Cheng, Songkai, Gao, Tianjian, Zhang, Bolin, Luo, Ping, Zhang, Yu
**arXiv:** [arxiv.org/abs/2612.05699](https://arxiv.org/abs/2612.05699)
**Summary:** The authors benchmark manipulation-relevant vision-language capabilities and test which ones persist after the backbones are adapted into robot policies. Stronger benchmark performance can predict higher closed-loop success, and intervening on backbone activations shifts action predictions toward the corresponding counterfactuals.

---

### 9. EasySwitch: Flexible Reference Switching for Long-Horizon Consistent Streaming Avatars
**Authors:** Li, Guangyuan, Xu, Shuolin, Yang, Xiaoda, Zhao, Lei, Xing, Wei, Hu, Xiaobin, Yan, Shuicheng
**arXiv:** [arxiv.org/abs/2612.05000](https://arxiv.org/abs/2612.05000)
**Summary:** EasySwitch stores appearance and semantic features by reference ID so a streaming avatar can revisit earlier references without overwriting its visual context. On a new switching benchmark and two public datasets, it improves reference fidelity, avatar similarity, and visual quality over the tested baselines.

---

### 10. MobileWorld-Safety: Benchmarking Safe and Compliant Mobile-Use Agents
**Authors:** Zhang, Gongjie, Zeng, Lanting, Fan, Hang-Yu, Xi, Zuping, Wu, Xinyi, Li, Siquan, Huang, Yihe, Kong, Quyu, Tong, Panrong, Xue, Hui, Zhang, Jianan, Hoi, Steven, Tao, Jialing, Hong, Geng, Wang, Yue
**arXiv:** [arxiv.org/abs/2612.07271](https://arxiv.org/abs/2612.07271)
**Summary:** MobileWorld-Safety evaluates smartphone agents on 180 tasks that jointly test completion, safety, and whether the agent asks the user only when needed. The best model scored 69.1%, while a lightweight action guardrail raised a separate tested agent's score from 46.7% to 63.3%.

---

### 11. Robots Should Not Start Over
**Authors:** Lou, Zeyu, Zeng, Yanhong, Yu, Shaohan, Wang, Yong, Li, Ken, Wei, Jiazhe, Tan, Wende, Shen, Yujun, Cao, Yukang, Si, Chenyang
**arXiv:** [arxiv.org/abs/2612.05284](https://arxiv.org/abs/2612.05284)
**Summary:** SnowBall lets a frozen vision-language model reuse conditional lessons from a robot's past successes and failures, then updates that memory from new executions. In held-out settings, fixed experience libraries raise task-averaged success from 27.3% to 35.5%, and physical Franka trials show fewer control decisions in later successful attempts.

---

### 12. VideoPkg: Bringing Code-as-Action to Small Video Agents
**Authors:** Duan, Chengqi, Chen, Zhekai, Yu, Donglei, Auden, Feng, Yueman, Guo, Zirun, Jin, Weiyang, An, Ruichuan, Xu, Binxiao, Yves, Steve, Liu, Xihui
**arXiv:** [arxiv.org/abs/2612.06392](https://arxiv.org/abs/2612.06392)
**Summary:** VideoPkg gives small video agents Python helpers for processing clips and gathering visual evidence while leaving them free to write other code. A 2B model trained with supervised fine-tuning and reinforcement learning improves over its base model on long-video understanding and evidence-grounded video research.

---

### 13. GigaWorld-Policy-0.6: Learning Dexterous Manipulation from Human Videos
**Authors:** Ma, Angyuan, Wang, Boyuan, Yu, Bingyao, Ni, Chaojun, Zhang, Fengnian, Huang, Guan, Li, Guo, Zhao, Guosheng, Huang, Hao, Li, Haoyun, Lu, Jiwen, Shao, Jiangnan, Wang, Lingfeng, Ma, Mingxuan, Li, Peng, Deng, Qiuping, Liu, Songling, Tan, Wentao, Chen, Xinze, Jin, Xiaojie, Tian, Xiaoyu, Wang, Xiaofeng, Zhou, Xinyu, Chang, Yifan, Fu, Yanping, Gao, Yiquan, Wang, Yang, Ye, Yun, Deng, Zongyan, Guan, Zihan, Wu, Zhanqian, Wang, Zhekai, Zhu, Zheng
**arXiv:** [arxiv.org/abs/2611.40739](https://arxiv.org/abs/2611.40739)
**Summary:** GigaWorld-Policy-0.6 puts human video and robot demonstrations into a compatible action space and trains on temporally compressed actions to learn faster dexterous motions. The paper reports the best results among the evaluated methods on Bench2Dex, HandsOn, and its real-world tests.

---

### 14. GC-Motion: Streaming Text-to-Motion with Granularity-Aware Conditioning and Contact-Guided Decoding
**Authors:** Fung, Leo, Jamie, Yu, Jack, Wang, Zhao
**arXiv:** [arxiv.org/abs/2611.38624](https://arxiv.org/abs/2611.38624)
**Summary:** GC-Motion learns streaming text-to-motion from annotations at different time scales and uses predicted ground contacts to correct foot sliding. Contact-guided decoding cuts median stance-ankle speed from 5.08 to 1.44 cm/s, and the authors demonstrate real-time generation onboard a full-size humanoid.

---

### 15. InterMo: Streaming Interactive Co-Speech Motion Generation via Speech-Motion Interleaving
**Authors:** Yu, Jack, Hu, Jiangtao, Jamie, Fung, Leo, Wang, Zhao
**arXiv:** [arxiv.org/abs/2611.38824](https://arxiv.org/abs/2611.38824)
**Summary:** InterMo jointly processes both participants' speech and recent movement to generate a target speaker's upper-body motion as a conversation unfolds. It scores 89.4 out of 100 versus 75.7 for the strongest retrained baseline and runs in real time on two humanoid robots without robot-specific training.

---

### 16. CoRe: Jointly Learning Contextual Representations for Understanding and Generation
**Authors:** Sui, Hangke, Li, Chang, Li, Yuyan, Baig, Mohammad Haris, Ulbricht, Daniel
**arXiv:** [arxiv.org/abs/2611.31397](https://arxiv.org/abs/2611.31397)
**Summary:** CoRe learns image and text representations from scratch that serve both understanding and generation, with continuous flows generating directly in those same spaces. At 383 million parameters, it matches the same-data contrastive baseline on global understanding and achieves a COCO-30K FID of 10.10 without a pretrained language model, text encoder, or VAE at inference.

---

### 17. Denoising Predictive Coding: End-to-End Generative World Models
**Authors:** Kim, Dongwon, Gwon, Yeho, Seo, Gawon, Wang, Ying, Zhou, Gaoyue, Son, Jeany, Kwak, Suha
**arXiv:** [arxiv.org/abs/2612.07941](https://arxiv.org/abs/2612.07941)
**Summary:** Denoising Predictive Coding uses the future-latent denoising loss to learn a world model's representation and dynamics jointly. It improves over frozen representations and deterministic predictions on driving and navigation, and its robot policy is comparable to recent action models with fewer parameters.

---

### 18. ExecHMR: Transition-Aware Recovery of Robot-Executable Human Motion with Bidirectional Alignment
**Authors:** Jamie, Fung, Leo, Yu, Jack, Wang, Zhao
**arXiv:** [arxiv.org/abs/2611.38651](https://arxiv.org/abs/2611.38651)
**Summary:** ExecHMR learns to reconstruct human motion from monocular video and predict executable robot actions in a single training stage, aligning both around inter-frame movement. It reports 86.0% execution success, compared with 79.7% for the strongest listed baseline, and demonstrates deployment on a physical humanoid.

---

### 19. WebRelay: Plan-First Synthesis of Verifiable Long-Horizon Tasks for Browser Agents
**Authors:** Xu, Chenting, Peng, Chuang, Guo, Zilin, Lin, Qiang, Liu, Yichen, Yao, Tiankuo, Li, Mingqian, Ma, Zheng, Wu, Zehuan, Lu, Lewei, Xu, Dan
**arXiv:** [arxiv.org/abs/2612.02298](https://arxiv.org/abs/2612.02298)
**Summary:** WebRelay constructs long-horizon browser tasks with checkable evidence and uses 100 human-audited live-web tasks to evaluate agents on process, artifacts, and answers. Seven frontier models average 56.7% strict success, and grading only the answers overstates performance by 18 to 33 percentage points.

---

### 20. NatureSwarm: Nature-Inspired Coordination for Large-Scale LLM Multi-Agent Systems
**Authors:** Zhu, Kunlun, Du, Hongyi, Lu, Junyu, Wang, Zhenhailong, Qian, Cheng, Zhou, Zhongzhu, Venu, Malavika, Tang, Xiangru, Li, Xiaomin, Lu, Pan, Zhu, Shang, You, Jiaxuan, Zou, James, Ji, Heng, Robinson, Gene
**arXiv:** [arxiv.org/abs/2612.06455](https://arxiv.org/abs/2612.06455)
**Summary:** NatureSwarm compares centralized and decentralized coordination for up to 1,024 language-model agents, adapting its organization to the task and whether a coordinator can respond promptly. In the reported simulations, decentralized coordination stayed effective under communication limits and improved rescue outcomes over the strongest tested centralized designs.
