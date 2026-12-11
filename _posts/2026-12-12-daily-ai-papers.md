---
title: "Daily AI Papers — December 12, 2026"
date: 2026-12-12
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-12/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - world-models
  - multimodal-agents
  - 3d-vision
---

### 1. PaperBanana: Automating Academic Illustration for AI Scientists
**Authors:** Dawei Zhu, Rui Meng, Yale Song, Xiyu Wei, Sujian Li, Tomas Pfister, Jinsung Yoon
**arXiv:** [arxiv.org/abs/2601.23265](https://arxiv.org/abs/2601.23265)
**Summary:** PaperBanana uses vision-language and image-generation models to coordinate agents that retrieve references, plan illustrations, render them, and refine them through self-critique. On a 292-case benchmark drawn from NeurIPS methodology diagrams, the authors report better faithfulness, conciseness, readability, and aesthetics than the compared baselines, and show that the approach also works for statistical plots.

---

### 2. Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation
**Authors:** Jingyang Ou, Ziheng Chen, Hongzhou Zhu, Liangyu Yuan, Yicheng Ji, Wenbo Su, Bo Zheng, Chongxuan Li
**arXiv:** [arxiv.org/abs/2611.38678](https://arxiv.org/abs/2611.38678)
**Summary:** Causal Self Forcing distills an autoregressive video model by having a causal teacher score student rollouts using heavily noised history, masking errors that would otherwise distort the score. The authors report that the few-step student outperforms both causal and bidirectional distillation baselines, with the gap widening on minute-long videos.

---

### 3. BLIP-3D: Fully Open Recipe and Data for Unified Text-to-3D and Image-to-3D Generation
**Authors:** Weikai Huang, An Yan, Luyu Yang, Jieyu Zhang, Ziqi Ma, Sijun Li, Jared Darlington, Hongqiao Chen, Bohao Chen, Chenhao Zheng, Letian Zhang, Silvio Savarese, Georgia Gkioxari, Zhongzheng Ren, Ranjay Krishna, Zeyuan Chen, Ran Xu
**arXiv:** [arxiv.org/abs/2612.04855](https://arxiv.org/abs/2612.04855)
**Summary:** BLIP-3D uses a shared 3D generator for text, single-image, and multiview inputs, combining vision-language representations with dense visual features for material and geometry fidelity. The authors release weights, code, a benchmark, and real and synthetic training datasets, and report improvements over open baselines across all three input modes.

---

### 4. Into the Continuum: Efficient Semi-Continuous Diffusion LLMs
**Authors:** Xinyang Zhou, Zigeng Chen, Qi Li, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.16310](https://arxiv.org/abs/2612.16310)
**Summary:** SC-dLLM adapts a pretrained autoregressive language model to generate blocks by refining unresolved predictions in continuous space and committing confident predictions as discrete tokens. The authors report that the 7B conversion uses about 1.1 billion additional training tokens and beats their autoregressive and diffusion controls on the aggregate seven-benchmark score.

---

### 5. Real-Time VLAs with World Model Foresight
**Authors:** Kangye Ji, Lei Bai, Huanan Liu, Ye Li, Hanyun Cui, Liuyang Song, Chenglei Wu, Hongbo Zhang, Yuan Meng, Zhi Wang
**arXiv:** [arxiv.org/abs/2612.17132](https://arxiv.org/abs/2612.17132)
**Summary:** WM4VLA forecasts what a robot will see when its next action chunk begins, so the policy can plan from that forecast instead of a stale frame. The authors report cutting forecast latency from 4.18 seconds to 31.3 milliseconds on an RTX 4090 and beating asynchronous baselines in simulation and real conveyor picking.

---

### 6. AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent
**Authors:** Jiaqi Li, Yutong Bian, Yanglin Zhang, Zihao Wang, Wancheng Niu, Luoyuan Zhang, Junjie Ma, Yingda Shen, Yuxiang Wang, Zhizheng Wu
**arXiv:** [arxiv.org/abs/2612.13684](https://arxiv.org/abs/2612.13684)
**Summary:** AmphionLive pairs an always-on voice frontend with an asynchronous tool-using language model so users can hear progress, interrupt, or correct ongoing work. The authors release multilingual duplex training data, models, and a live harness, and report that their 9B model leads the evaluated open full-duplex models on tool use.

---

### 7. Casual Exo2Ego: From Third-Person Recordings to First-Person Videos
**Authors:** Meng-Li Shih, Yu-Hsuan Yeh, Yu-Lun Liu, Brian Curless
**arXiv:** [arxiv.org/abs/2612.16424](https://arxiv.org/abs/2612.16424)
**Summary:** Casual Exo2Ego uses reconstructed scene geometry, human motion, and camera cues to guide a pretrained video generator from one third-person recording to a first-person view. Training on real and synthetic footage from both static and moving cameras improves reported visual fidelity and video quality on Ego-Exo4D and Nymeria.

---

### 8. KTransformers-FineTune: Beyond Offload with Layout-Aware and Schedule-Optimized Heterogeneous MoE Fine-Tuning
**Authors:** Peilin Li, Xingxing Hao, Hongtao Chen, Weiyu Xie, Yaowei Zheng, Bowen Wu, Yujie Yang, Huanming Shen, Qingliang Ou, Boxin Zhang, Jingqi Tang, Ziwei Yuan, Dongdong Kuang, Zhangchi Feng, Jiaheng Dai, Qianrui Yang, Jianwei Dong, Shaoyuan Chen, Jiahao Wang, Yaochen Han, Yuening Zhu, Jiaqi Liao, Xianglin Chen, Zhiyuan Ai, Yongwei Wu, Mingxing Zhang
**arXiv:** [arxiv.org/abs/2612.13730](https://arxiv.org/abs/2612.13730)
**Summary:** KTransformers-FineTune turns the host CPU into a compute partner for sparse mixture-of-experts fine-tuning, using memory layouts and scheduling designed for uneven expert loads. The authors report 4.0 to 16.1 times the throughput of prior offloading systems and fine-tuning a 671B model at a 2K context with 10 GB of GPU memory alongside the CPU.

---

### 9. VITRO: Extracting Objects Sealed in Refractive Containers with Gaussian Ray Tracing
**Authors:** Li-Zhong Szu-Tu, Ting-Lin Wu, Chia-Jui Chang, He Syu, Yi-Ruei Liu, Wei-Lun Chao, Yu-Lun Liu
**arXiv:** [arxiv.org/abs/2612.17345](https://arxiv.org/abs/2612.17345)
**Summary:** VITRO traces refracted rays through a closed container while modeling the container, its medium, and the object separately, allowing the object to be rendered on its own. Across seven objects in water-filled containers, the authors report roughly halving the best baseline's geometric error and improving visibility in novel views of real specimens.

---

### 10. Worlds at Anchor: Consistent Multi-Agent World Generation with 3D Anchors
**Authors:** Woonho Ko, Minjun Kim, Hyun-kyu Ko, Younghyun Kim, Woojeong Baek, Eunbyung Park
**arXiv:** [arxiv.org/abs/2612.09618](https://arxiv.org/abs/2612.09618)
**Summary:** Worlds at Anchor uses shared 3D anchors to exchange information between agents' generated video views at corresponding scene locations. Its authors introduce SharedScene-Bench and report more consistent views than prior models in both static and dynamic scenes.

---

### 11. FORM-HOI: A Large-Scale 4D Dataset and Markerless Pipeline for Human-Object Interactions
**Authors:** Daniel Zou, Shalin Jain, Xianghui Xie, Ziqiang Huang, Hang Qiu, Umar Iqbal, Jiefeng Li, Jingrui Yu, Aleksandr Efitorov, Xinghao Zhu, Huihua Zhao, Jan Kautz, Yan Chang, Soha Pouya, Stan Birchfield, Hesam Rabeti, Bowen Wen
**arXiv:** [arxiv.org/abs/2612.15683](https://arxiv.org/abs/2612.15683)
**Summary:** FORM-HOI records 43.6 hours of human-object interactions without markers or wearables, using multiview footage of 50 people handling 96 everyday objects. Its pipeline produces whole-body and 3D object-motion annotations, which the authors validate against motion capture and use to improve reconstruction, forecasting, and simulated humanoid policy learning.

---

### 12. VLX-Decide: A System One Model for Multimodal Agents across Digital and Physical Environments
**Authors:** Tiancheng Zhao, Peng Liu, Yibo Ma, Chunxin Fang, Kyusong Lee
**arXiv:** [arxiv.org/abs/2612.11416](https://arxiv.org/abs/2612.11416)
**Summary:** VLX-Decide maps an instruction and multimodal context to a probability distribution over candidate actions in one forward pass, using a learned mechanism to match the query to each candidate. On the authors' 4,400-example image and video decision benchmark, the 27B model leads the 29 evaluated baselines, and the 2B version beats the strongest baseline by 9.2 points.

---

### 13. C³-Edit: Rethinking Complex Instruction-Guided Image Editing across Scenes, Constraints, and Compositions
**Authors:** Peiyuan Zhang, Qiuwei Ren, Xueying Li, Yibo Wang, Wenhui Jin, Hongbo Liu, Ningjing Liu, Xiangyu Zhao, Pengfei Chen, Yu Tian, Shaofeng Zhang, Zhihang Zhong, Xue Yang
**arXiv:** [arxiv.org/abs/2612.16893](https://arxiv.org/abs/2612.16893)
**Summary:** C³-Edit Bench evaluates 1,300 image editing tasks across scene complexity, constraints, and operation composition, checking whether models follow every instruction and preserve untouched regions. The authors report that the strongest model fully satisfies only 41.38% of the hardest tasks, while their training-free agent preserves untouched regions best among the compared approaches.

---

### 14. Perdura: The Model Decides, the Runtime Keeps State
**Authors:** Haoyu Wang, Zhen Wang, Zhiyu Yang, Hanqing Wang, Kaichen Huang, Shuo Wang, Bo An
**arXiv:** [arxiv.org/abs/2612.05288](https://arxiv.org/abs/2612.05288)
**Summary:** Perdura is an agent harness that keeps task state in a running program and shows the model a projection of it, rather than making the model reconstruct current state from a transcript. It reaches the reported score-cost frontier in seven of eight settings, and its stored state lets a killed runtime resume a task.

---

### 15. DONK: Multiplayer World Models with Generative World State
**Authors:** Guian Fang, Dongyue Lu, Shengju Qian, Xin Wang, Mike Zheng Shou
**arXiv:** [arxiv.org/abs/2612.17162](https://arxiv.org/abs/2612.17162)
**Summary:** DONK jointly generates video from multiple viewpoints and explicit entity states by denoising them together, keeping each view tied to the same simulated world. The authors report real-time four-player Rocket League rollouts in a single generation step, with state edits reflected across views, and transfer the design to Counter-Strike 2.

---

### 16. JARVIS-Bench: Benchmarking Personal Intelligence Agents on Long-Horizon Real-User Daily Traces
**Authors:** Weizhi Zhang, Wei-Chieh Huang, Yueqing Liang, Liwei Jiang, Zhengxiang Wang, Liangwei Yang, Zechen Li, Yuchen Wu, Haozhen Zhang, Yu Wang, Yuanchen Bei, Yue Zhou, Siqi Zhu, Henry Peng Zou, Jiahong Liu, Xinni Zhang, Paul Martin, Joseph Marvin Imperial, Yuyang Luo, Xiongxiao Xu, Baixiang Huang, Shanglin Wu, Lucas Resck, Yibo Wang, Yuqing Liu, Langzhou He, Chengze Li, Yuxin Tian, Kening Zheng, Enze Ma, Boi Huynh, Zheng Hui, Rui Yang, Tao Feng, Jie Yang, Shanghao Li, Haoran Wang, Wooseong Yang, Hanrong Zhang, Huanhuan Ma, Daye Yoon, Yaozu Wu, Shikan Lian, Xiaoqian Ruan, Fangxin Wang, Hyeonjeong Park, Hins Hu, Wenzhe Fan, Chen Wang, Yifan Wang, Jintao Huang, Yijun Wang, Haixin Wang, Yating Wu, Cheng Qian, Yifan Gu, Dongyuan Li, Song Wang, Aylin Caliskan, Jindong Wang, Xiao Luo, Yankai Chen, Kai Shu, Xue Liu, Yuexing Hao, Xiaomin Li, Philip S. Yu
**arXiv:** [arxiv.org/abs/2611.40844](https://arxiv.org/abs/2611.40844)
**Summary:** JARVIS-Bench uses 28 to 44 days of participants' multimodal self-tracking logs, along with personas and survey responses, to test implicit preferences, proactive help, emotion modeling, and cross-domain transfer. Across 54 models, the authors find that more memory and larger models help, but current frontier systems still fall short of robust personalization in the studied population.

---

### 17. Video and World Models Should Understand the Arrow of Time, but Can Secretly Cheat with Compression Artifacts Instead
**Authors:** Jessica Bader, Mateusz Pach, Serge Belongie, Bartosz Zieliński, Dawid Rymarczyk
**arXiv:** [arxiv.org/abs/2612.17284](https://arxiv.org/abs/2612.17284)
**Summary:** The authors find that video compression can leave asymmetric artifacts that let models guess whether a video is playing forward or backward without understanding the depicted events. They introduce tests for codec sensitivity and codec-free temporal understanding, and find that both probing and violation-of-expectation evaluations are sensitive to the shortcut.

---

### 18. B-MEM: Belief-Grounded Procedural Knowledge Use for LLM Agents
**Authors:** Minsung Kim, Nakyeong Yang, Kang-il Lee, Seunghyun Yoon, Minbeom Kim, Kyomin Jung
**arXiv:** [arxiv.org/abs/2612.16400](https://arxiv.org/abs/2612.16400)
**Summary:** B-MEM maintains a language-based belief about the environment and task progress to decide which retrieved agent skills apply and how to adapt them. The authors report higher success with fewer environment steps than the compared inference methods on ALFWorld and WebShop, and improvements when using the framework in training and a CLI agent.

---

### 19. Steer-S1: Scaling World-Action Models via Steerability Pretraining
**Authors:** Hanyang Yu, Haitao Lin, Qijin She, Wun Lam Yeung, Yu Liu, Yutong Wang, Jingbo Zhang, Zeyu Huang, He Zhang, Zeming Li, Ping Tan
**arXiv:** [arxiv.org/abs/2612.15277](https://arxiv.org/abs/2612.15277)
**Summary:** Steer-S1 lets a vision-language model provide task, object, and motion guidance while a pretrained world-action model handles precise robot control. The authors report larger downstream gains from scaling guidance-aligned data than from standard pretraining, as well as lower token use and wall time than direct vision-language model control in simulation.

---

### 20. EfficientStream: Towards Real-Time Streaming Video Understanding on Mobile Devices
**Authors:** Ahmed Heakl, Abdelrahman Elsayed, Rana Zayed, Abdelrahman M. Shaker, Fahad Shahbaz Khan, Salman Khan
**arXiv:** [arxiv.org/abs/2612.17232](https://arxiv.org/abs/2612.17232)
**Summary:** EfficientStream caches live video context, retrieves evicted attention state from disk without re-encoding frames, and trains the model to answer once rather than repeatedly for the same event. The authors report that the 0.8B model processes an hour of live video on an iPhone 17 Pro using 8% of its battery, with 0.12 seconds to first token.
