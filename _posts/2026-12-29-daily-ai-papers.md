---
title: "Daily AI Papers — December 29, 2026"
date: 2026-12-29
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-29/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - voice-agents
  - robot-learning
  - multimodal-generation
---

### 1. LLaDA3.0-Live: Listening, Speaking, and Delegating in Real-Time Full Duplex
**Authors:** Haoxing Chen, Kun Chen, Xueyi Chen, Zhiyu Cui, Jinjie Gu, Zhangxuan Gu, Yuge Huang, Yilei Jiang, Zhenzhong Lan, Hao Li, Jianguo Li, Yuke Li, Huabin Liu, Haoxuan Liu, Kaiyang Liu, Jian Liu, Lin Liu, Zihang Liu, Yuxuan Lou, Yuxin Ma, Guobin Ma, Xiusong Sun, Renhe Sun, Ye Tao, Qi Wang, Huanyu Wang, Weiqiang Wang, Lingxiao Wei, Jincenzi Wu, Rumeng Wu, Yipeng Xing, Chenyi Yan, Kai Yang, Yingtao Zhang, Zhihui Zhang, Yuan Zhou, Liwang Zhu, Pengcheng Zhu
**arXiv:** [arxiv.org/abs/2612.44721](https://arxiv.org/abs/2612.44721)
**Summary:** LLaDA3.0-Live is an open-source speech-to-speech model that handles pauses, backchannels, and interruptions while delegating longer tasks in the background. The authors report a score of 94.3 on Artificial Analysis’s Conversational Dynamics benchmark, with 600 ms interruption latency and 990 ms resumption latency.

---

### 2. Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation
**Authors:** Yu-Yang Sheng, Chang-Hsun Wu, Kuei-Chun Wang, Hung-Kai Chung, Sheng-Yu Huang, Chi-Pin Huang, Yu-Chiang Frank Wang
**arXiv:** [arxiv.org/abs/2612.45387](https://arxiv.org/abs/2612.45387)
**Summary:** A shared model predicts how the robots’ joint task will unfold and guides separate controllers for each robot, which can be swapped without retraining the shared model. The authors report mean success rates of 86.8% on RoboFactory and 73.5% on RoboTwin bimanual tasks, ahead of their centralized and decentralized baselines.

---

### 3. TerraWeld: Persistent 3D Worlds from Imperfect Generated Views
**Authors:** Yuning Gong, Chenjie Cao, Tengfei Wang, Yisu Zhang, Xuhui Zuo, Junta Wu, Zhenwei Wang, Yuanyuan Gao, Yangfu Li, Hao Yu, Yanci Zhang, Chunchao Guo
**arXiv:** [arxiv.org/abs/2612.42213](https://arxiv.org/abs/2612.42213)
**Summary:** TerraWeld builds persistent 3D Gaussian scenes from sparse generated panoramas by aligning depth across views before refining textures one location at a time. Across 50 scenes, it scored better than the tested reconstruction baselines on visual quality and aesthetics and produced lower tracking and flow-cycle errors.

---

### 4. Real-Time Computer Use Agents with Asymmetric Self-Play
**Authors:** Rongjie Huang, Ao Qu, Kaichen Zhou, Paul Pu Liang
**arXiv:** [arxiv.org/abs/2612.41976](https://arxiv.org/abs/2612.41976)
**Summary:** SpeedCUA pairs a fast 4B executor with a 27B supervisor that can offer corrections or take over difficult tasks. Collaborative self-play rewards both task success and completion in fewer steps, and the authors report faster completion than their baselines on OSWorld tasks.

---

### 5. FileMem: Remembering Personal Files at the Right Level of Detail
**Authors:** Hoang-Nhat Nguyen, Nguyen Bao Anh, Chen Change Loy
**arXiv:** [arxiv.org/abs/2612.42665](https://arxiv.org/abs/2612.42665)
**Summary:** FileMem keeps observations from personal files at several levels of detail and revisits the source when cached evidence is too coarse to support a claim. On HippoCamp it reached 65.6 file-retrieval F1 and 61.4% answer accuracy; compared with a memory baseline, its unsupported-claim rate fell from 11.7% to 4.9%.

---

### 6. C2A-Kernel-Bench: Benchmarking Continuous Kernel Evolution for CUDA-to-Ascend Migration
**Authors:** Xianpan Zhou, Yin Zhang, Tao Wu
**arXiv:** [arxiv.org/abs/2612.44332](https://arxiv.org/abs/2612.44332)
**Summary:** C2A-Kernel-Bench gives coding agents 115 real CUDA or Triton kernels to migrate and optimize on Ascend NPUs within a fixed time budget. Even among models with similarly high pass rates, final throughput varied widely; the four top agents improved on their own first passing implementations by 2.41–4.05× in geometric mean on the tasks they passed.

---

### 7. Codar-DNA-Bench: systematic evaluation of DNA language models on homologous and repetitive regions of the human genome
**Authors:** Zhuoxiao Yang, Yifan Fu, Yuen Zeng, Wenhao Fang, Peilin Li, Junye Zhang, Zhangchi Feng, Yangyifei Luo, Yuanlong Yan, Richong Zhang, Jianxin Li
**arXiv:** [arxiv.org/abs/2612.44391](https://arxiv.org/abs/2612.44391)
**Summary:** Codar-DNA-Bench uses 555 controlled items to evaluate how well DNA language models distinguish similar copies and interpret repetitive regions of the human genome. The tested models often recognized related sequences but struggled to locate exact copy boundaries or recover the variants that distinguish one copy from another.

---

### 8. Chronicle: A Unified Data, Post-Training, and Evaluation Framework for Real-Time Dual-Brain Voice Agents
**Authors:** Yangzhuo Li, Yifu Chen, Shengpeng Ji, Shangyue Jia, Hongchen Pan, Changhao Pan, Jingyu Lu, Tianle Liang, Haorong Ying, Wenrui Liu, Fei Liu, Sitong Cheng, Liumeng Xue, Lin Li, Qingyang Hong
**arXiv:** [arxiv.org/abs/2612.41890](https://arxiv.org/abs/2612.41890)
**Summary:** Chronicle combines data synthesis, post-training, and evaluation for voice assistants that keep talking and listening while an asynchronous agent handles longer tasks. Its WavAgentBench uses 1,007 live sandbox instances, and the authors report that their trained models match frontier closed-source real-time voice models on that benchmark.

---

### 9. Code2Pref: Visual Code as an Interface for Constructing Multimodal Preference
**Authors:** Tianyi Xiong, Chenxi Liu, Chunyuan Deng, Jinfa Huang, Kaiyu Zhang, Xiaofang Wang, Ramani Duraiswami, Xiaoyu Sun, Shuyan Dong
**arXiv:** [arxiv.org/abs/2612.45136](https://arxiv.org/abs/2612.45136)
**Summary:** Code2Pref constructs visual preference pairs from SVG programs whose editable attributes make prompt constraints directly checkable. The authors report that these preferences transfer beyond SVG, improving two reward-model backbones across five preference benchmarks and improving text-to-image generation when used as an RL reward.

---

### 10. Can Image Models Animate on Cue? A Benchmark and Agentic Workflow for GIF Generation
**Authors:** Maohua Li, Qirui Li, Peng Chen, Yiduo Li, Hanlin Tang, Yixuan Xu, Kan Liu, Tao Lan, Shao-Qun Zhang
**arXiv:** [arxiv.org/abs/2612.44940](https://arxiv.org/abs/2612.44940)
**Summary:** GIFGen-Bench evaluates 16 image models on 205 animation tasks and finds that visually consistent frames do not guarantee smooth motion or clean loops. A workflow that plans frames, splits sprite sheets, and repairs generated animations improved overall scores by 8.1 points on average across the ten models it was tested on.

---

### 11. Learning Transferable Interaction Capabilities in Omni-modal LLMs
**Authors:** Xingrui Wang, Nilesh Kulkarni, Varun Nagaraja, Alan Yuille
**arXiv:** [arxiv.org/abs/2612.31986](https://arxiv.org/abs/2612.31986)
**Summary:** OmniStream trains multimodal models to answer spoken questions and handle follow-ups as audio and video arrive over time. It improved all three tested model families, including a rise from 20.1% to 42.6% multi-turn accuracy for Qwen3-Omni on the authors’ benchmark.

---

### 12. Improving Generalist Policies via Contrastive Flow at Test-Time
**Authors:** Dwip Dalal, Chahit Jain, Aditya Potnis, Paul Pamichev, Yanlin Chen, Svetlana Lazebnik, Unnat Jain
**arXiv:** [arxiv.org/abs/2612.27445](https://arxiv.org/abs/2612.27445)
**Summary:** ContrastFlow uses a robot policy’s own visual attention to make its actions depend more strongly on task-relevant parts of the scene, without retraining or adding another model. The authors report better out-of-distribution simulation results and improved performance across five models on four real manipulation tasks.

---

### 13. Decision Assistants
**Authors:** Shashwat Goel, Shashwat Chandra, Advay Pal, Albert Catalan-Tatjer, Nikhil Chandak, Jonas Geiping
**arXiv:** [arxiv.org/abs/2612.37771](https://arxiv.org/abs/2612.37771)
**Summary:** Decision Assistants trains models to describe the likely consequences of a choice in natural language. It scores those descriptions by whether a reader model can use them to answer forecasting questions with verifiable outcomes, and reports that post-training improves those forecasts while making the descriptions shorter.

---

### 14. Semantic dynamics of LLM agent populations as an early warning of hidden cooperation
**Authors:** Andrey Seryakov, Max Gordeev, Ivan Lyaptsev
**arXiv:** [arxiv.org/abs/2612.32309](https://arxiv.org/abs/2612.32309)
**Summary:** The authors test whether aggregate patterns in what LLM agents generate can signal hidden coordination without reading individual messages for meaning. In a ten-agent toy experiment, division of labor and synchronized actions distinguished cooperating groups from independent agents more clearly than communication itself.

---

### 15. Gamma-Zero (γ_0): A Coarse-to-Fine World-Action Model for Humanoid Loco-Manipulation
**Authors:** Jiakun Zheng, Zehao Yu, Feng Jian, Jiyuan Shi, Chenjia Bai, Xuelong Li
**arXiv:** [arxiv.org/abs/2612.44265](https://arxiv.org/abs/2612.44265)
**Summary:** Gamma-Zero separates humanoid manipulation into predicting the intended interaction, generating whole-body motion, and issuing low-level motor commands. Trained on more than 11,000 hours of first-person demonstrations, it outperformed the tested baselines on a physical robot during sequences that combine movement and object handling.

---

### 16. Crumble: Large-Scale Pretraining for Human-Object Interaction Reconstruction
**Authors:** Alexandros Benetatos, Ilya A. Petrov, Gerard Pons-Moll, Gül Varol
**arXiv:** [arxiv.org/abs/2612.44439](https://arxiv.org/abs/2612.44439)
**Summary:** Crumble uses 1.45 million automatically annotated images to learn how to reconstruct a person and the object they are handling from a single image. It outperformed the tested methods on the Open3DHOI benchmark without per-image optimization, and its frozen features also improved contact estimation.

---

### 17. Team Agents for Multi-User Collaboration: Coordination Mechanisms and Governance
**Authors:** Jianxing Liu, Wan Huang, Siqi Meng, Yilin Xiao, Yu Liu, Lihong Wang, Xixi Rao, Xiangkun Wang, Chaofan Pan, Xuemei Cao, Chuang Zhou, Junnan Dong, Shengyuan Chen, Qinggang Zhang, Xiao Huang, Xin Yang, Lingfei Ren
**arXiv:** [arxiv.org/abs/2612.42483](https://arxiv.org/abs/2612.42483)
**Summary:** This survey examines how AI agents support groups of people with different information, goals, and authority, covering shared memory, planning, execution, privacy, and verification. It separates evidence from real teams from simulations and highlights problems such as preserving approvals when plans change.

---

### 18. ReDAPT: Recurrent Depth Adaptation for Large Reasoning Models
**Authors:** Yecheng Wu, Song Han, Han Cai
**arXiv:** [arxiv.org/abs/2612.44397](https://arxiv.org/abs/2612.44397)
**Summary:** ReDAPT uses supervised fine-tuning and on-policy distillation to adapt already post-trained transformers to run repeated passes through their middle layers. Across six models, the authors report average gains of 13.4 percentage points in competition math and 19.3 points in code generation over the starting models.

---

### 19. Position Without Positional Embeddings: A Directional Mechanism in NoPE Transformers
**Authors:** Matan Avitan, Ido Nachum, Yanai Elazar, Yoav Goldberg
**arXiv:** [arxiv.org/abs/2612.41896](https://arxiv.org/abs/2612.41896)
**Summary:** The authors show how a causal transformer without positional embeddings can infer position from the declining attention it pays to the beginning-of-sequence token. They verify the mechanism through measurement and interventions in three trained decoders, including models trained to predict the next token.

---

### 20. Code2World2Action: Code-Guided World Action Models
**Authors:** Wenrui Bao, Xinxin Liu, Bin Ren, Yunhao Ge, Yuzhang Shang
**arXiv:** [arxiv.org/abs/2612.42338](https://arxiv.org/abs/2612.42338)
**Summary:** Code2World2Action has a coding agent test a manipulation plan in a physics replica before a robot follows a video of the successful simulation. In seven unseen RoboTwin tasks, simulated guidance yielded 61.6% mean success versus 54.6% with human-video guidance, and the physical robot placed an unseen can correctly in 24 of 30 trials.
