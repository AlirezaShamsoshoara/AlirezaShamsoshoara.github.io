---
title: "Daily AI Papers — December 01, 2026"
date: 2026-12-01
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-01/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-agents
  - world-models
  - video-reasoning
---

### 1. AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?
**Authors:** Pengfei Zhou, Yixing Ma, Weidong Tang, Hexin Wang, Shuo Liang, Yi Zhang, Ruizhi Qiu, Meng Luo, Yanlin Li, Hongzhan Lin, Bowen Li, Jiancheng Pan, Zhongjie Lao, Qinglong Cao, Zhengfeiyang Zhang, Haoyuan Chen, Bin Xu, Yingxuan Ren, Xiaoda Yang, Yuhui Xie, Jianye Pang, Siyao Wang, Chongbin Yu, Siyuan Ma, Jiachen Luo, Jiaqi Lang, Run Liu, Longtao Wu, Shusheng Li, Zeyu Yan, Da Peng, Xiao Cui, Zhaokai Wang, Mingyang Wang, Suhan Duan, Anqi Li, Jiangming Wang, Yixu Huang, Lekang Jiang, Yaxi Qu, Wentong Zhao, Chunlin Liu, Mo Zhang, Shengrui Han, Xinfeng Yang, Ruilin Tang, Zhenglin Wan, Yeying Jin, Kaipeng Zhang, Wangbo Zhao, Yang You
**arXiv:** [arxiv.org/abs/2611.38800](https://arxiv.org/abs/2611.38800)
**Summary:** AAAWorld evaluates generated games with a human-grounded benchmark of 1,001 games across 15 primary and 42 secondary genres, using recorded gameplay and player ratings rather than runnability alone. Its study of eight models and five harnesses finds that player feedback improves playability and experience more than self-improvement guided by automated reports, while a trained Game Reviewer Agent better approximates human judgments.

---

### 2. EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory
**Authors:** Yiyan Ji, Ziteng Feng, Jiayi Tian, Qianqian Xie, wang jingbo, Jiaming Wang, Hang Zhang, Fei Wang, Yuting Xu, Tianlin Zhang, Xu Hu, Xiuxian Li, Wei Zhang, Mingyang Yin, Jia Lu, Junran Peng, Zhaoxiang Zhang, Mu Xu, Jiaheng Liu
**arXiv:** [arxiv.org/abs/2611.36464](https://arxiv.org/abs/2611.36464)
**Summary:** EmbodiedExploreGym provides a configurable UnrealZoo-based 3D environment with first-person observations and a unified tool interface, alongside a benchmark of 307 validated tasks across 12 task types and 11 scenes. Evaluation of 12 multimodal models finds a best task-completion rate of 67.43%, with long-term memory and coordination across task stages distinguishing stronger agents.

---

### 3. Skill-Venus: Towards Agent-Oriented Skill Search
**Authors:** Venus Team, Sunhao Dai, Changle Qu, Minghao Tang, Xiaofeng Wu, Jingwen Chen, Shiyu Ni, Qiao Tong, Guoqing Wang, Changshuo Zhang, Keping Bi, Changhua Meng, Weiqiang Wang
**arXiv:** [arxiv.org/abs/2611.38132](https://arxiv.org/abs/2611.38132)
**Summary:** Skill-Venus lets agents search for and load skills as their capability needs evolve during execution, training its searcher from trajectories on nearly 100,000 synthesized executable tasks. Across three agent models, it reports a 6.3% improvement in average end-to-end task scores while reducing skill-search calls by 26.4%.

---

### 4. When Does Temporal Grounding Help Video Reasoning?
**Authors:** Yan Shu, Thomas De Min, Moreno D'Incà, Massimiliano Mancini, Paolo Rota
**arXiv:** [arxiv.org/abs/2611.37452](https://arxiv.org/abs/2611.37452)
**Summary:** This study introduces ReliaNeedle and the ReGAP metric to test whether video-reasoning answers actually depend on the temporal spans a model predicts as evidence. It finds that stronger grounding helps accuracy only when answers rely on it, and that necessary-evidence training data plus grounding-only reinforcement-learning rewards improve this reliance whereas answer rewards can erode it.

---

### 5. MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?
**Authors:** Jiaqi Tang, Xiaogang Xu, Youyang Zhai, Yaoyu Yang, Jianmin Chen, Botong Geng, Yingying Yan, Lihao Liu, Wei Wei, Kelu Yao, Xiaobin Hu, Aimin Pan, Jiafei Wu, Zhe Liu, Qifeng Chen, Shuicheng Yan
**arXiv:** [arxiv.org/abs/2611.38006](https://arxiv.org/abs/2611.38006)
**Summary:** MarrBench evaluates 54 classic vision tasks under a constraint that images reach only the model's vision encoder and agents must write programs that draw results without reaccessing the images. Across ten multimodal models, the best score is 65.2/100 and all models receive substantially more coarse-level than pixel-level credit, exposing a gap between recognition and precise visual delineation.

---

### 6. Eidetic Code World Model
**Authors:** Wenqing Tian, Zijian Zhang, Qiang Liu, Liang Wang
**arXiv:** [arxiv.org/abs/2611.28878](https://arxiv.org/abs/2611.28878)
**Summary:** Paintress combines an executable geometric proxy with persistent 3D Gaussian appearance memory, separating confidence-gated memory writes from globally refined readout to preserve previously generated places. On the Expedition-33 revisit benchmark, it reports 52.12% detail retention versus 10.91% for CWM, with substantially lower appearance discrepancy even after longer absences.

---

### 7. DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video
**Authors:** Yi Wang, Xin Zhao, Tian Meng, Rui Dai, Chi Zhang, Cui Tang, Bingzheng Liu, Fucheng Wang, Haopeng Zhang, Ruidong Ding, Yang Li, Kaikui Liu, Xiangxiang Chu
**arXiv:** [arxiv.org/abs/2611.40972](https://arxiv.org/abs/2611.40972)
**Summary:** DriveStreamBench evaluates whether vision-language models can causally monitor driving video and issue calibrated alerts when a user-specified condition occurs, organizing shared driving events into four cognitive levels. Under a unified streaming protocol, all evaluated models, including a supervised reference baseline, fall short of the benchmark's basic watch-and-notify capability.

---

### 8. Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation
**Authors:** Xu He, Runqi Wang, Hejia Chen, Jiaming Zhang, Haoxian Zhang, Songlin Tang, Changyuan Zheng, Yifan Xu, Minghong Cai, Liyang Chen, Yiran Qiao, Pengfei Wan, Zhiyong Wu
**arXiv:** [arxiv.org/abs/2611.41909](https://arxiv.org/abs/2611.41909)
**Summary:** Semantic Forcing combines an autoregressive semantic planner with a causal diffusion renderer and semantic-guided memory retrieval to support successive user instructions during streaming video generation. Trained with EventVid's 2.5 million single-event and 245,000 multi-event videos, the framework reports improved semantic coherence, instruction following, and visual quality over existing streaming approaches.

---

### 9. Mundo: Towards Customizable World Models
**Authors:** Yihang Luo, Zunnan Xu, Shangchen Zhou, Yushi Lan, Kang Liao, Zerui Gong, Xiao-Ming Wu, Qingyi Tao, Zhonghua Wu, Bixuan Jin, Fei Wang, Zhi Hou, Xiaogang Wang, Xingang Pan, Chen Change Loy
**arXiv:** [arxiv.org/abs/2611.37932](https://arxiv.org/abs/2611.37932)
**Summary:** Mundo reconstructs scenes as editable executable programs that separate object layout and physical properties from appearance, using visual verification and numerical fitting to refine the scene. Program execution produces motion and contact under specified actions and forces, guiding video generation while enabling spatial exploration and improving 3D proxy reconstruction and camera control.

---

### 10. Native Scalable Memory Models with Transformers
**Authors:** Ziyang Xu, Lucia Cascone, Aniello Castiglione, Michele Nappi, Wenyu Liu, Xinggang Wang
**arXiv:** [arxiv.org/abs/2611.37432](https://arxiv.org/abs/2611.37432)
**Summary:** Memory Transformer adds bounded hierarchical recurrent states to vision Transformers and scales memory capacity independently of backbone width and depth. Experiments report accuracy gains with nearly unchanged per-frame latency, while MeT-Large uses 92.7% less persistent state and offers approximately three-times faster causal framewise inference than TRecViT-Large.

---

### 11. LiveCue: Your VLM Is Secretly a Proactive Streaming Assistant
**Authors:** Yuandong Yang, Xiangyu Zeng, Yuhan Zhu, Zhiqiu Zhang, Guowei Tang, Haoran Chen, Qingyi Si, Jiaqi Wang, Limin Wang
**arXiv:** [arxiv.org/abs/2611.40933](https://arxiv.org/abs/2611.40933)
**Summary:** LiveCue is a training-free harness that organizes frozen vision-language models into proactive streaming assistants using reusable interaction specifications, task-appropriate state, and paced inference. It leads the compared streaming-trained models and agent frameworks across six proactive-interaction benchmarks, suggesting that organizing existing capabilities can rival specialized training.

---

### 12. GuaVAE: Guidance-Aligned End-to-End VAE Training for Latent Diffusion
**Authors:** Andrey Chugunov, Maksim Nakhodnov, Aibek Alanov
**arXiv:** [arxiv.org/abs/2611.41506](https://arxiv.org/abs/2611.41506)
**Summary:** GuaVAE tunes a VAE encoder end to end by aligning a trainable diffusion transformer's features with guidance-enhanced features from a frozen pretrained transformer, avoiding an external representation model. On ImageNet at 256-by-256 resolution, the resulting system reports gFID of 3.73 without classifier-free guidance and 1.43 with it, with improvements across backbone sizes.

---

### 13. Bowerbird: Evolving and Internalizing Behavioral Strategies for Long-Horizon Visual Coding
**Authors:** Hai-Long Sun, Chenglei Wang, Jingdong Chen, Han Peng
**arXiv:** [arxiv.org/abs/2611.37943](https://arxiv.org/abs/2611.37943)
**Summary:** Bowerbird combines step-level progress evaluation, feedback-driven behavioral-playbook evolution, and strategy internalization through supervised fine-tuning and reinforcement learning for long-horizon visual coding. It reports an 18.8% improvement over outcome-based training while reducing token usage by 31.8% and interaction turns by 32.2%, without requiring strategy guidance at inference.

---

### 14. ZETA: Towards Real-time AGI in the Frontier AAA Game with Zeroth Embodied Task Agent
**Authors:** Jiahao Lu, Shicheng Fang, Jiajun Chen, Chuanyuan Tan, Chunbiao Feng, JingJing Gong, Yining Zheng, Yuxin Wang, Xipeng Qiu
**arXiv:** [arxiv.org/abs/2611.36517](https://arxiv.org/abs/2611.36517)
**Summary:** ZETA separates fast reactive control from long-horizon reasoning and memory in a dual-system game agent, supported by dual-path inference that handles KV-cache inconsistency caused by history compression. The authors report completion of 20 hours of GTA V main-story gameplay and promising cross-game generalization in live-streamed GTA VI gameplay, releasing the framework and inference infrastructure.

---

### 15. Edits Without Abilities: Weight-Space Programming on a Small Vision-Language Model
**Authors:** Khalil Hennara, Muhammad Hreden, Sara Chrouf, Safwan AlModhayan
**arXiv:** [arxiv.org/abs/2611.39858](https://arxiv.org/abs/2611.39858)
**Summary:** This study tests gradient-free weight-space programming on a small vision-language model across six document and reasoning tasks, finding edits that reduce character error rates but do not create missing perceptual abilities. Held-out evaluation reveals proxy optimization, overstated teacher-forced results, and shrinking development gains, motivating human oversight of the objective and search.

---

### 16. PAN 2: Joint Conceptual and Perceptual Modeling Enables World Simulation and Simulative Reasoning
**Authors:** PAN Team, Jiuhai Chen, Mingkai Deng, Zeyu Feng, Yi Gu, Matt Gwilliam, Guangyi Liu, Hongyi Xu, Zhiyang Xu, Ben Caffee, Xin Gao, Yingqing Guo, Ligong Han, Guowei He, Yiyan Hu, Mingjia Huo, Jeff Lai, Xuezhi Liang, Tingting Liao, William Lin, Zihan Liu, Kartik Patwari, Phu Pham, Mohammad Areeb Qazi, Junda Su, Prateksha Udhayanan, Dequan Yang, Tianle Yu, Yuheng Zha, Zhengzhong Liu, Eric P. Xing
**arXiv:** [arxiv.org/abs/2611.38268](https://arxiv.org/abs/2611.38268)
**Summary:** PAN 2 combines a pretrained language model for structured conceptual-state prediction with a diffusion model for perceptual-state prediction, enabling world simulation and reasoning about action outcomes. It reports 84.5% on six dimensions of physical intelligence and 34.0% full-plan completion, while removing either conceptual or perceptual reasoning reduces full-plan completion to zero.

---

### 17. Vision in the Era of Agents: Toward Recursive Self-Improvement
**Authors:** Dong Chen, Shuai Ge, Yu Fu, Xiangyu Ren, Zhihao Zhang, Hao Wang, Changshuo Wang, Jiayi Ji, Henghui Ding, Shuting He
**arXiv:** [arxiv.org/abs/2611.41879](https://arxiv.org/abs/2611.41879)
**Summary:** This survey frames visual agents as models operating within an agent harness and organizes experience-driven improvement into within-task adaptation, self-evolution, and recursive self-improvement. It reviews methods and evaluation protocols across visual understanding, generation, computer use, and embodied interaction, distinguishing their sources of experience and targets of change.

---

### 18. Youtu-VL 2.0: Unlocking Native Multimodal Intelligence with Modality-Aware Capacity, Routing, and Memory
**Authors:** Qinglong Zhang, Yun Liu, Yunjia Xi, Junru Lu, Lingfeng Qiao, Xinyi Dai, Qianwen Zhang, Haoyu Cao, Di Yin, Qiang Lin, Xing Sun, Yinghui Li, Jiarui Qin, Yinsong Liu, Deqiang Jiang, Yunhang Shen, Ke Li, Xin Li, Yongheng Zhang, Biao Liu, Daixian Liu, Ao Shen, Xianjie Liu, Qian Cao, Xueyan Wu, Guotao Liang, Yucheng Zhou, Hang Zheng, Renting Rui, Qingyao Li, Yanshu Li, Zhuoshi Pan, Yingqi Shi, Jiayi Kuang, Tianxiang Jiang, Yilin Long
**arXiv:** [arxiv.org/abs/2611.40926](https://arxiv.org/abs/2611.40926)
**Summary:** Youtu-VL 2.0 introduces a native multimodal mixture-of-experts architecture with recurrent and sparse-attention layers, modality-aware shared experts and routing, and text-selective lexical memory. Its 32B-A4B base model is trained on 15.2 trillion tokens with a curriculum extending context to 256K, and reports strong text, multimodal, and long-context performance.

---

### 19. ThinkerBell: Understanding Before Generation for Track-Conditioned Video Motion Editing
**Authors:** Minjung Shin, Sooyeon Go, Dongseok Shim, Takashi Shibuya, Shusuke Takahashi, Wei-Yao Wang, Youngjung Uh, Yuki Mitsufuji
**arXiv:** [arxiv.org/abs/2611.40295](https://arxiv.org/abs/2611.40295)
**Summary:** ThinkerBell couples a vision-language-track reasoner trained on 1.9 million track-understanding questions to a video generator, interpreting sparse trajectories before editing object or camera motion. On a real source-target video benchmark, it reports state-of-the-art target-video fidelity in every category and trajectory controllability in all categories involving camera motion.

---

### 20. Native Position Reindexing for Sparse Attention
**Authors:** Lei Zhu, Zexuan Qiu, Zhiwei Li, Zhongwei Wan, Tong Che, Huayang Li, Tian Liang, Hao Gu, Zhijiang Guo, Irwin King, Leo Liang
**arXiv:** [arxiv.org/abs/2611.37952](https://arxiv.org/abs/2611.37952)
**Summary:** Native Position Reindexing assigns consecutive positions to each query's selected sparse-attention tokens during training and inference, keeping relative distances within the attention budget and using fused kernels to preserve efficiency. With matched OLMo-3-7B continued pretraining, RiRoPE improves 64K RULER by 6.14 points and HELMET by 4.40 points, retaining about 90% of its 64K RULER score at 512K without further training.
