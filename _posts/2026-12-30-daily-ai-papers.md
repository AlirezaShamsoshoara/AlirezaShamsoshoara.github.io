---
title: "Daily AI Papers — December 30, 2026"
date: 2026-12-30
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-30/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-generation
  - world-models
  - agent-learning
---

### 1. YiMu: Direct Your Avatar in Real Time with Versatile Control
**Authors:** Yanghao Wang, Hongrui Wang, Dong Liang, Yiling Kuang, Bowen Dong, Rongjin Guo, Leung Ka Chun, Yunqiao Yang, Jiale Yuan, Huankang Guan, Yuyang He, Xinyu Fu, Yang Bo, Tianyu Huang, Kien T. Pham, Chenyang Lei, Suiyun Zhang, Yuhao Liu, Rui Liu, Long Chen
**arXiv:** [arxiv.org/abs/2612.45409](https://arxiv.org/abs/2612.45409)
**Summary:** YiMu v1 generates synchronized speech and video from an image, a voice sample, and a stream of text instructions that can change the avatar’s actions or scene mid-generation. The authors report streaming 768p video at 24 frames per second, with 900 ms to the first frame.

---

### 2. When Agents Can Rewrite Model Weights
**Authors:** Yutao Sun, Yue Xu, Mingshuai Chen, Tiancheng Zhao
**arXiv:** [arxiv.org/abs/2612.44245](https://arxiv.org/abs/2612.44245)
**Summary:** In 48 matched sessions on Qwen3.5 checkpoints, agents editing weights without gradients could change existing behaviors and repair some failures, but showed little evidence of adding new reasoning skills. In a separate experiment, a single-row edit reduced repetition while retaining 96.6% of newly correct answers.

---

### 3. GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction
**Authors:** Dianyi Wang, Leheyi De, Shu Yao, Wenhan Wang, Wenhao Fan, Xiangzhao Hao, Xiaotian Yang, Zhiyue Zhao, Zhongyao Wang, Zongbao Zhang, Bo Peng, Chaofan Ma, Gengxiong Zhuang, Ji Zhao, Junshu Pan, Qian Yu, Xianghao Yu, Xuehai Bai, Yan Hu, Yuanyang Yin, Yuhan Zhang, Ziyang Chu, Zongyang Qiu, Huipeng Deng, Bin Fu, Qiaosheng Zhang, Kaipeng Zhang, Tong Wu, Yu Qiao
**arXiv:** [arxiv.org/abs/2612.45408](https://arxiv.org/abs/2612.45408)
**Summary:** GWM-Elysium-v1 connects an agent planner to a real-time audiovisual renderer through a shared representation that preserves world state across interactions. Its transition-scoring method reduced visible seam breaks from 17.5% to 0.6% across 238 multi-turn sessions.

---

### 4. Ruler-SI: Noise-Calibrated Adaptive Validation for Agent Self-Improvement
**Authors:** Ziming Li, Jiatan Huang, Xiaoguang Guo, Xiao-ming Wu, Zehong Wang, Yanfang Ye, Chuxu Zhang
**arXiv:** [arxiv.org/abs/2612.43788](https://arxiv.org/abs/2612.43788)
**Summary:** Ruler-SI adjusts how much validation compute each candidate receives based on score differences and evaluation noise. Across four optimizers, four benchmarks, and two base models, it used 35% fewer evaluation tokens while achieving comparable test-set gains.

---

### 5. HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors
**Authors:** Zimu Zhang, Chenghong Li, Ziming Quan, Lingwei Dang, Wei Min, Yebin Liu
**arXiv:** [arxiv.org/abs/2612.45443](https://arxiv.org/abs/2612.45443)
**Summary:** HandCrafter reconstructs 3D hand motion from one video by using a geometry model and video diffusion to synthesize complementary views. It estimates hand pose from those views without cropping and reportedly reconstructs motion better under severe occlusion.

---

### 6. HyperCLOVA X OMNI: Orchestrating Helpful and Reliable Agents for Real-World Services
**Authors:** NAVER CLOUD HyperCLOVA X Team
**arXiv:** [arxiv.org/abs/2612.43893](https://arxiv.org/abs/2612.43893)
**Summary:** HyperCLOVA X OMNI accepts text, images, video, and audio and responds with text and tool calls. The model completed 88.3% of tasks in vision mode on the authors’ 692-task benchmark across 24 live Korean sites, within 3.9 percentage points of the best commercial API model tested.

---

### 7. CodeWorld-Bench: Evaluating Code-to-Video Pipelines from Scene Construction to Video Synthesis
**Authors:** Yunqiao Yang, Yuhao Liu, Jiale Yuan, Rongjin Guo, Dong Liang, Yanghao Wang, Ka Chun Leung, Yiling Kuang, Hongrui Wang, Rui Liu, Hongsheng Li
**arXiv:** [arxiv.org/abs/2612.45348](https://arxiv.org/abs/2612.45348)
**Summary:** CodeWorld-Bench evaluates how well coding agents construct editable scene programs and how well video generators follow the resulting visual guides. Across six generators that could also run without guides, agent-built guides raised mean task scores by 25.17 points out of 100, but generators could also reproduce errors in those guides.

---

### 8. One Trajectory, Many Worlds: Scaling Robot Video-Action Data with Quality-Aware Generative Re-Rendering
**Authors:** Yuzhuo Chen, Xinyu Wang, Huafeng Shi, Haoqin Hong, Jiahang Tu, Yucheng Wang, Shujuan Li, Zhiyuan Song, Teng Xi, Guoxin Zhang, Zehua Ma, Weiming Zhang
**arXiv:** [arxiv.org/abs/2612.43752](https://arxiv.org/abs/2612.43752)
**Summary:** ManyWorlds re-renders robot demonstrations under different visual conditions and checks whether the edited video still matches the recorded actions. Screening lowered the estimated rate of action-incompatible videos from 23.9% to 3.3% and raised mean RoboTwin success from 29.2% to 38.3% versus random selection at equal data volume.

---

### 9. PixelWorld: Physically Consistent Video Generation with Pixel Programming
**Authors:** Siyuan Ma, Ruotian Peng, Yuntian Wang, YuAn Wang, Yu Qi, Wenqian Zhang, Feiyang Liu, Cheng Ye, Yixuan Ye, Yatian Pang, Siyuan Wang, Zhen Liu, Yandong Wen, Weiyang Liu
**arXiv:** [arxiv.org/abs/2612.47147](https://arxiv.org/abs/2612.47147)
**Summary:** PixelWorld asks a language model to write Python that computes scene dynamics and directly outputs RGB frames, without a separate physics engine, renderer, or diffusion model. With GPT-6.3-Astra, it outperformed the compared diffusion and hybrid baselines on primary metrics across nine video and image benchmarks.

---

### 10. Focal Credit Assignment for Ultra Long-Horizon Agentic Reinforcement Learning
**Authors:** Shengda Fan, Zihao Tang, Shengze Huang, Murong Ma, Haizhen Huang, Weiwei Deng, Yeyun Gong, Jian Jiao, Yankai Lin
**arXiv:** [arxiv.org/abs/2612.37570](https://arxiv.org/abs/2612.37570)
**Summary:** FocalRL identifies consequential mistakes in failed agent rollouts and scores short repair attempts alongside full trajectories. The authors report that it outperformed GRPO at the same rollout budget on search and coding benchmarks, and their Qwen3.5-9B research agent reached 57.9% on BrowseComp.

---

### 11. LossSlice: Decoupling Context Access from Token Updates in Shared-KV Transformers
**Authors:** Zhiyi Hong, Shilin Li, Shoukun Han, Yuyang Ding, Mingqing Yuan, Juntao Li
**arXiv:** [arxiv.org/abs/2612.46746](https://arxiv.org/abs/2612.46746)
**Summary:** LossSlice skips upper-layer updates at unsupervised token positions when those layers can still read earlier context through shared keys and values, preserving all parameter gradients in that setting. On Gemma-4-E4B, it sped up three fine-tuning epochs by 1.47× on search and 1.37× on coding, and sped up online GRPO policy updates by 1.20×.

---

### 12. MemGist: Towards Autonomous Hybrid Memory for Large Language Models
**Authors:** Kaining Liu, Wuqiang Zheng, Xiang Yu, Wenjie Wang, Sunhao Dai, Xinyu Lin, Siqi Wu, Yang Zhang, Fuli Feng, Xiangnan He
**arXiv:** [arxiv.org/abs/2612.45943](https://arxiv.org/abs/2612.45943)
**Summary:** MemGist uses compact memory tokens both to represent past context and to retrieve the original text when exact details matter. With a 128K-token history, the authors report decoding 3.66× faster than a full KV-cache baseline.

---

### 13. ChangeJEPA: Learning and Planning in the Space of Changes
**Authors:** Liang Yao, Fan Liu, Hongbo Lu, Xiang Gu, Yijun Shen, Chuanyi Zhang, Pai Peng
**arXiv:** [arxiv.org/abs/2612.32781](https://arxiv.org/abs/2612.32781)
**Summary:** ChangeJEPA predicts task-relevant changes in position, angle, and scale instead of full future states, then chooses plans by matching those predictions to a goal image. With two to six predicted scalars per horizon, it achieved 97.81% mean planning success across four tasks.

---

### 14. DaCapo: Unified Real-Time Character Replacement for Minute-Scale Videos
**Authors:** Shengrong Gu, Peiyan Guan, Yequan Bie, Duo Li, Quande Liu, Xi Chen, Zili Yi
**arXiv:** [arxiv.org/abs/2612.41409](https://arxiv.org/abs/2612.41409)
**Summary:** DaCapo replaces a reference character’s identity in a source video by anchoring the edit on keyframes and propagating it through successive video chunks, without requiring masks or pose skeletons. The authors report real-time generation at 768p for minute-scale videos after training on short clips.

---

### 15. Cast: Locality-Aware Co-location for Efficient Multi-Agent LLM Serving
**Authors:** Seungjae Lim, Sukmin Cho, Sumin Lee, Youngjin Kwon
**arXiv:** [arxiv.org/abs/2612.46239](https://arxiv.org/abs/2612.46239)
**Summary:** Cast groups agents on serving instances based on expected KV-cache retention, repeated prefill work, and shared execution time, then adapts placement as workloads change. Across four multi-agent workflows, it cut mean call latency by up to 44% and mean job completion time by up to 42% compared with Agentix.

---

### 16. SWE-Xplorer: Scaling Coding Agents through Iterative Tree Search
**Authors:** Mahir Labib Dihan, Mohammed Eunus Ali, Md Rizwan Parvez
**arXiv:** [arxiv.org/abs/2612.44936](https://arxiv.org/abs/2612.44936)
**Summary:** SWE-Xplorer repeatedly searches alternative software-repair paths, combines information from paths that reach the same code state, and selects among patches in a final tournament. On SWE-bench Verified with GPT-5-mini, increasing from three to five iterations raised its resolve rate from 54.6% to 61.4%.

---

### 17. FlashLVSM: A Constant-Time View-Synthesis Transformer
**Authors:** Younggeun Lee, Byeonghyeon Lee, Seungtae Nam, Seungryong Lee, Jungwoo Kim, Woonho Ko, Solgil Oh, Jiaolong Yang, Eunbyung Park
**arXiv:** [arxiv.org/abs/2612.46632](https://arxiv.org/abs/2612.46632)
**Summary:** FlashLVSM groups source views and retrieves the most relevant group for each target so the neural renderer’s cost stays independent of the total source-view count after retrieval. It rendered 256×256 images at 188 frames per second on one consumer GPU, maintaining that speed as inputs increased from 32 to 256 views.

---

### 18. OMNIVIA Technical Report
**Authors:** Maxim Smolyakov, Maxim Metalnikov, Artemiy Tarazanov, Ilya Borovik, Ruslan Kalimullin, Dmitry Vasiliev, Yulia Korovina, Danilo Malbashich, Vitalii Farkhitdinov, Vyacheslav Ivinsky, Victoria Volf, Nikolay Makhalin, Anna Kostikova, Anastasia Mordasheva, Sophia Sadekova, Mikhail Barg, Aleksei Kondrashin, Aleksandra Smolenkova, Aleksei Minin, Alexander Kapitanov
**arXiv:** [arxiv.org/abs/2612.45296](https://arxiv.org/abs/2612.45296)
**Summary:** OMNIVIA pairs an external language model with a 3B speech model that can keep listening and responding while the language model works. The speech model runs in real time on a 10 GB RTX 3080, and the system averaged 4.48 out of 5 per turn on a Russian adaptation of Full-Duplex-Bench-v2.

---

### 19. PwP: Panoramas without Panoramas: Camera-Controlled 360° Video from Any View via Perspective-Only Adaptation
**Authors:** Louison Lu, Qi Pan, Ting-Hsuan Chen, Xinyu Huang, Wenbin He, Hengyuan Zhang, Cho-Ying Wu, Yue Wang, Liu Ren
**arXiv:** [arxiv.org/abs/2612.46997](https://arxiv.org/abs/2612.46997)
**Summary:** PwP first learns to generate panoramas from partial views, then adapts to a target domain using only perspective videos. On driving-scene evaluations, the authors report gains over prior methods while generating full camera-controlled 360-degree video without target-domain panoramas.

---

### 20. Probe, Predict, Plan: Hardware-Aware Test-Time Scaling on Personal Devices
**Authors:** Sneha Deshmukh
**arXiv:** [arxiv.org/abs/2612.40754](https://arxiv.org/abs/2612.40754)
**Summary:** A two-minute hardware probe estimates decoding speed and helps choose between a larger model, longer reasoning, and parallel sampling on Apple Silicon laptops. On an unseen 8 GB laptop, its choices met every tested time limit on average, while those from a large-batch cost model overran the two main limits by 44–49%.
