---
title: "Daily AI Papers — December 11, 2026"
date: 2026-12-11
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-11/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - code-as-representation
  - 3d-vision
  - embodied-ai
---

### 1. 3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications
**Authors:** Junwei He, Hongbo Ma, Qinfeng Xiao, Jiakui Hu, Heyuan Li, Xiangchen Yin, Meng Luo, Runyi Yang, Liaoyuan Fan, Yapeng Mi, Song Wang, Yanjun Zhao, Yuanhao Su, Xiao Cui, Jie Huang, Zhe Cao, Dubing Chen, Sibo Wang, Shuangkang Fang, Guanting Dong, Guanyu Jiang, Rui Huang, Yiwu Zhong, Xiaoguang Han, Chenfanfu Jiang, Houqiang Li, Ping Luo, Marc Pollefeys, Luc Van Gool
**arXiv:** [arxiv.org/abs/2612.17181](https://arxiv.org/abs/2612.17181)
**Summary:** This survey frames 3D coding, which represents geometry, appearance, and behavior as executable programs, under one taxonomy spanning CAD, procedural geometry, shaders, physics, and interactive scenes. It catalogs 50 datasets and 71 benchmarks, names four factors that make reported scores hard to compare, and proposes a counterfactual test of whether generated programs keep their design intent after edits.

---

### 2. Object Anchor:Scaling Instance-Centric Generative Video Rendering
**Authors:** Liujia Ma, Yiming Hao, Jiewen Xiao, Yuantao Chen, Mutian Xu, Xiaoguang Han
**arXiv:** [arxiv.org/abs/2612.14777](https://arxiv.org/abs/2612.14777)
**Summary:** Object Anchor gives each object a fixed world-space anchor and extends rotary position embeddings (InstRoPE) with instance identity and the camera-to-anchor transform, so generated video keeps object appearance consistent under motion and revisits. The authors also build HyperScene, a dataset of artist-modeled indoor scenes, and report state-of-the-art object consistency and camera following among open-source models on PROWBench.

---

### 3. Understanding and Harnessing Latent Knowledge in Large Foundation Models
**Authors:** Fei Shen, Linrui Xu, Chuancheng Shi, Chenhang Cui, Yixin Xiang, Yue Feng, Shuyi Miao, Jian Yu, Xiaohao Liu, Jinhe Bi, Pengyang Shao, Yanpeng Sun, Xiaobo Xia, Tat-Seng Chua
**arXiv:** [arxiv.org/abs/2612.17246](https://arxiv.org/abs/2612.17246)
**Summary:** This survey defines latent knowledge as information a foundation model has learned but does not reliably express or use, and compares studies by content, internal carrier, method, and evidence. It argues that probes and interventions must be paired with checks on where recovered information comes from, and lists open questions about knowledge that is hard to verbalize.

---

### 4. PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent
**Authors:** Ruiyang Si, Guodong Lv, Jiayu Huang, Haoqing Wang, Xiaoyi Zhang, Kewei Zhang, Feixiang Ruan, Yintianrun Zhang, Yufan Deng, Yichen Liu, Xu Huang, Ye Huang, Yihao Zhang, Hao Chen, Shukai Gong, Duomin Wang, Haiwen Feng, Xiuyu Li, Zhen Dong, Daquan Zhou
**arXiv:** [arxiv.org/abs/2612.17172](https://arxiv.org/abs/2612.17172)
**Summary:** PyRUA-Coder 1.0 is an open 27B robot-use agent that expresses actions as executable code with short line-level annotations instead of long chain-of-thought, trained only in simulation with distillation and reinforcement learning. The authors report 18-45x lower token use than an equally sized reasoning agent, about 1 s per turn, 57.1% success on RoboTwin 2.0, and zero-shot real-time control of an unseen physical dual-arm robot.

---

### 5. Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation
**Authors:** Zekai Zhang, Yanran Zhang, Shengming Yin, Kun Yan, Xiao Xu, Dayiheng Liu, Bo Zheng, Chenfei Wu
**arXiv:** [arxiv.org/abs/2612.15631](https://arxiv.org/abs/2612.15631)
**Summary:** Qwen-SVG treats text, image, video, and audio generation as a single code-generation problem, describing each modality as renderable code, including a new MDCT-based CodeAudio format for speech, sound effects, and music. A JavaScript renderer turns the generated code document into output, and the authors demonstrate the shared formulation across nine tasks.

---

### 6. Multi-LoRA Training: Synchronization Is All Devices Don't Need
**Authors:** Nemo Lv, Rio Yang, Nolan Ho, Steven Chiang, Kieran Liu, Atlas Zeng, Bosong Yang, Andrew Chen, Pony Ma
**arXiv:** [arxiv.org/abs/2612.15016](https://arxiv.org/abs/2612.15016)
**Summary:** MintZero trains many independent LoRA adapters over a shared frozen model without collective communication: each GPU reads base-model shards from peers, offloads adapter gradients to host memory, and lets the CPU run optimizer updates asynchronously. On Qwen models it matches FSDP2 for a single session, outperforms it by up to 5.58x in concurrent training, and sustains 98.2% GPU utilization under bursty arrivals.

---

### 7. MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos
**Authors:** Weiyu Zhao, Haozhe Xie, Shuo Yang, Sizhe Zhao, Huan Wang, Shuigen Wang, Qinglin Liu, Chenyang Wang, Shengping Zhang, Xiangyang Ji
**arXiv:** [arxiv.org/abs/2612.16918](https://arxiv.org/abs/2612.16918)
**Summary:** MiDiVLA learns latent actions from unlabeled Internet videos by concentrating action dynamics at the coarsest of several quantization scales, then uses them as pseudo-labels to pretrain vision-language-action models before adapting on limited robot data. With EgoDex pretraining, it raises average success from 52.1% to 64.6% in SimplerEnv and from 38.7% to 61.7% on four real Franka tasks.

---

### 8. StruC: Structured SVG Generation via Contour Latent Flow
**Authors:** Mingrui Zhao, Pengkai Zhu, Sunil Hadap, Seungbae Bang
**arXiv:** [arxiv.org/abs/2612.15910](https://arxiv.org/abs/2612.15910)
**Summary:** StruC converts raster images into editable SVGs by representing them as ordered layers of contour occupancy plus local contour fragments that carry geometry and appearance. Structured latent flow models generate these parts, and on SVG-Stack the method outperforms the evaluated baselines on structural recovery and editability while keeping strong raster fidelity.

---

### 9. Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement
**Authors:** Xikai Liu, Yingxin Li, Kaiyu Jiang, Bin Wen, Tingting Gao
**arXiv:** [arxiv.org/abs/2612.15230](https://arxiv.org/abs/2612.15230)
**Summary:** SearchEvo improves a search agent by evolving its harness rather than its weights, splitting the system into three locked evaluation layers and four editable execution layers and accepting only gated single-layer edits. Across frozen backbones it beats six external harnesses, improving DRACO by up to 10.1 points, cutting tool calls up to 6.9x and cost up to 57%, and transferring zero-shot to ResearchRubrics.

---

### 10. JoyAI-Retail-VL: E-Commerce Native Multimodal Foundation Models
**Authors:** Sule Bai, Ximan Liu, Shi-Yu Tian, Guoqing Yang, Yong Liu, Tianrui Zhu, Yeda Wang, Chengzhi Gao, Weishan Bi, Yipeng Sun, Simiu Gu, Zheng Li, Zhida Jiang, Junhua Shu, Yang Pei, Chengzhi Huang, Xiyu Liu, Liangxu Zhang, Long Zhang, Xuhui Xia, Zhaolong Xing, Zhen Chen, Jinbao Xue, Ke Zhang
**arXiv:** [arxiv.org/abs/2612.16321](https://arxiv.org/abs/2612.16321)
**Summary:** JoyAI-Retail-VL is a family of e-commerce multimodal models (27B dense, 35B-A3B MoE, and 4B dense) built with domain-adaptive mid-training, iterative fine-tuning, reinforcement learning, and on-policy distillation. The 27B model ranks first on the authors' 13,109-question in-house retail benchmark, and all sizes beat size-matched open-weight baselines on general benchmarks.

---

### 11. Code as Pixels: Language Model Programs for Better Image Diffusion
**Authors:** Hongyang Du, Yunfei Xie, Cheng Wan, Xiaoyan Cong, Shihang Gui, Shitian Zhao, Vitor Guizilini, Chen Wei, Junjie Ye, Yue Wang
**arXiv:** [arxiv.org/abs/2612.17346](https://arxiv.org/abs/2612.17346)
**Summary:** Code as Pixels is a training-free method that pauses image diffusion midway, lets a coding agent inspect and edit the decoded image, then re-encodes and denoises only the edited region. The authors report open-source state of the art on six of seven text-to-image benchmarks and drift-free multi-turn editing with frozen models.

---

### 12. Can Coding Agents Build Search Engines?
**Authors:** Jianlyu Chen, Bingyu Yan, Haoran Jin, Niklas Muennighoff, Jianjin Zhang, Nan Wang, Jiahao Wang, Lei Xiong, Siqi Bao, Chaozhuo Li, Qiwei Ye, Defu Lian, Zheng Liu
**arXiv:** [arxiv.org/abs/2612.16984](https://arxiv.org/abs/2612.16984)
**Summary:** Search-Engine Bench tests whether coding agents can build and optimize search systems with 47 tasks covering search pipelines, backbone model training, and retrieval-augmented generation, scored on private held-out queries. Agents produced executable solutions on most runs but struggled to meet task-specific requirements, balance quality against latency and resources, use validation feedback, and generalize to unseen queries.

---

### 13. MobileRUA: An Agent Framework for Household Mobile Manipulation
**Authors:** Zetian Song, Yijin Wang, Qize Yu, Yue Chen, Minghua He, Wenxuan Song, Hongming Chen, Yan Qin, Lianrui Fan, Haocheng Tang, Lihui Niu, Shiyu Huang, Haoang Li, Ping Luo, Jiaqi Zhang, Siwei Ma, Wen Gao
**arXiv:** [arxiv.org/abs/2612.14377](https://arxiv.org/abs/2612.14377)
**Summary:** MobileRUA drives household mobile manipulation with a multimodal LLM by projecting arm reachability masks onto the head camera view, building a TSDF map online, and pairing goal-level and motion-level primitives. Without per-task training, it reports a 42.00% success rate on 100 BEHAVIOR-1K tasks versus 26.00% for RoboHarness V2.

---

### 14. Planopolis: From a Single Layout to a Realistic 3D Urban World
**Authors:** Sangoh Kim, Jinhyeok Choi, Soojong Jeon, Youngjin Shin, Yoonchan Kim, Namwoo Kim, Donghyun Yoon, Yoonjin Yoon, Seungryong Kim
**arXiv:** [arxiv.org/abs/2612.16851](https://arxiv.org/abs/2612.16851)
**Summary:** Planopolis generates detailed semantic 3D urban meshes from semantic and height maps by progressively injecting semantic conditioning into a pretrained 3D generative model. The resulting meshes then condition video diffusion for realistic, text-controllable appearance, and the authors report state-of-the-art layout adherence and structural coherence.

---

### 15. Feed-Forward Long Sequence Streaming 3D Gaussian Splatting with Token Memory Retrieval
**Authors:** Honggyu An, Mungyeom Kim, Minkyeong Jeon, Jisang Han, Jaewoo Jung, Sunghwan Hong, Takuya Narihira, Kazumi Fukuda, Donghwan Shin, Yuki Mitsufuji, Seungryong Kim
**arXiv:** [arxiv.org/abs/2612.17335](https://arxiv.org/abs/2612.17335)
**Summary:** ReMemSplat streams 3D Gaussian Splatting reconstruction over long image sequences by retrieving earlier Gaussians from a spatial memory and relevant tokens from a token memory, generating new Gaussians only for newly observed or poorly reconstructed regions. Across five datasets it outperforms offline and streaming baselines and scales to sequence lengths where offline methods run out of memory.

---

### 16. Beyond Motion Copying: Instruction-Guided Character Animation via Instruction Contrast
**Authors:** Luchao Qi, Ishan Rajendrakumar Dave, Jui-Hsien Wang, Jiaye Wu, Jun Myeong Choi, Rushikesh Zawar, Roni Sengupta, Xue Bai
**arXiv:** [arxiv.org/abs/2612.15464](https://arxiv.org/abs/2612.15464)
**Summary:** EditAnimate animates a character from a reference video while applying text-specified motion edits, such as changing movement direction or a limb's pose. It adds an instruction contrast term to the flow-matching loss so the model stops copying the reference motion, and generalizes from rendered training videos to real people, cartoons, and animals.

---

### 17. Agentic Video Motion Editing with Point Tracks
**Authors:** Cheng-De Fan, Mian-Heng Shan, Ming-Lun Lee, Kun-Ru Wu, Yu-Chee Tseng, Yao-Chih Lee, Jia-Bin Huang, Yu-Lun Liu
**arXiv:** [arxiv.org/abs/2612.17336](https://arxiv.org/abs/2612.17336)
**Summary:** This framework edits what happens in a video by having a coding agent measure source motion as point tracks, write code that converts them into target tracks, and feed those to a track-conditioned video model. A fresh agent session reviews the result, and the method improves edit accuracy and preservation over open video editors and commercial video generation models.

---

### 18. H2-DETR: Hierarchical Hybrid Vision Transformer for Real-Time Object Detection
**Authors:** Longfei Liu, Yuting Li, Zhe Feng, Ke Ye, Shixiong Kai, Dexiong Chen, Weiran Huang, Xuanlong Yu, Xi Shen
**arXiv:** [arxiv.org/abs/2612.14489](https://arxiv.org/abs/2612.14489)
**Summary:** H2-DETR is a real-time detector with a hierarchical hybrid ViT backbone that uses high-resolution convolutions for fine features and global attention at coarser scales, distilled from a plain ViT teacher. It reports a new real-time state of the art on COCO, with H2-DETR-X reaching 61.0 box AP using 41% of RF-DETR-2X's parameters at 1.68x faster inference.

---

### 19. Edit What Matters: Context-Aware Sparse Inference for Visual Editing
**Authors:** Daneul Kim, Masato Ishii, Akio Hayakawa, Takashi Shibuya, Jaesik Park, Yuki Mitsufuji
**arXiv:** [arxiv.org/abs/2612.16694](https://arxiv.org/abs/2612.16694)
**Summary:** SLICE speeds up pretrained image editors by running them only on the tokens an edit affects plus their context, correcting drift with occasional full evaluations and needing no retraining. It reports 2.24x and 2.35x H100 speedups on local edits with Qwen-Image-Edit and FLUX.1 Kontext, reaching 4.37x when combined with temporal caching.

---

### 20. 4K4World: Photorealistic Feed-Forward 3D Gaussian Splatting at 4K Resolution
**Authors:** Weiyi Xue, Jialiang Chen, Jiahao Lu, Yuanhao Su, Siqi Li, Yulou Liu, Yiheng Zhang, Wenhao Hong, Yi Wei, Siwei Liu, Sirui Han, Haiping Wang, Yuan Liu
**arXiv:** [arxiv.org/abs/2612.01299](https://arxiv.org/abs/2612.01299)
**Summary:** 4K4World reconstructs a 3D Gaussian scene for 4K novel-view rendering from fewer than 10 forward-facing 4K images in about 2 seconds, using a sparse frustum voxel grid that progressively adds 2K and 4K features. Trained only on DL3DV, it outperforms feed-forward and per-scene optimization baselines across six datasets.
