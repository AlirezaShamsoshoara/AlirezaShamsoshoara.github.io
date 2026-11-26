---
title: "Daily AI Papers — November 26, 2026"
date: 2026-11-26
permalink: /blog/ai-papers/2026/11/daily-ai-papers-11-26/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - multimodal-models
  - efficient-transformers
---

### 1. Real2SimLab: A Unified Platform for Real-to-Simulation Transfer
**Authors:** Yongchang Zhang, Jie Huang, Yunhe Ni, Ningyu Zhou, Guangyu Zhao, Ruixun Liu, Rui Huang, Yidi Wu, TianZe Zhang, Zixiang Jiang, Xiang Li, Kevin Shen, Yiwu Zhong
**arXiv:** [arxiv.org/abs/2611.34849](https://arxiv.org/abs/2611.34849)
**Summary:** Real2SimLab unifies real-to-simulation evaluation by running generated simulation programs against each benchmark's original scorer, and provides a contamination-filtered pipeline for training data and reward annotations. The platform supports 47 coding agents and five non-agent methods across six benchmarks, alongside an open-source research map of nearly 300 related papers.

---

### 2. Sage-Med: Scaling Medical Multimodal Intelligence
**Authors:** Med Team, Ming Hu, Cheng Tang, Wei Li, Rongbin Li, Feilong Tang, Junru Hu, Hongze Zhu, Qiujuan Yan, Huanze Tang, Shaocong Wei, Siyuan Yan, Min Cen, Zhongxing Xu, Zhonghua Wang, Lie Ju, Zhen Yu, Wenjie Li, Shiyan Su, Jing Hao, Jingyong Liang, Diping Song, Fang Yan, Chenglong Ma, Junzhi Ning, Haochen Xue, Zanting Ye, Chenrun Wang, Jinjie Wei, Yi Xin, Jianghan Shen, Siqi Luo, Jiyao Liu, Huidong Xie, Jun Zhao, Rulin Zhou, Longquan Jiang, Ziyan Huang, Ying Chen, Hanxiao Zhang, Junyang Wu, Mouxiao Bian, Jiashi Lin, Chenyu Wang, Qi Qin, Jie Huang, Yiling Zhou, Jiawei Chen, Kefan Wang, Jingjing Hua, Yaoyu Liu, Huihui Xu, Tianbin Li, Jin Ye, Ziyang Chen, Shujian Gao, Zilin Lu, Jiangtao Yan, Changkai Ji, Wenhao Tang, Xinyi Zeng, Yuxing Chen, Hongwei Yang, Rongzhao Zhang, Jinru Ding, Yingcheng Wu, Zhenfei Yin, Jinzhe Li, Lu Lu, Yun Zhong, Zhishan Lin, Bingli Wang, Xiaohan Ren, Jianmin Qian, Penghao Zhao, Zhongbo Tian, Zhenbang Zhou, Peiling Dai, Mengjing Zhao, Jingyu Zheng, Pinan Liu, Shiwei Li, Victoria Mar, Cristina Vico-Alonso, Qiang Wu, Xianming Liu, Lingtong Huang, Dili Song, Minghui Zhang, Wenlong Zhang, Qipeng Guo, Yuqiang Li, Nanqing Dong, Yun Gu, Qi Duan, Hongliang Ren, Hongming Shan, Yin Xie, Xiang An, Benyou Wang, Yueming Su, Yefeng Zheng, Zongyuan Ge, Chun-Mei Feng, Jie Xu, Yu Qiao, Junjun He, Yirong Chen
**arXiv:** [arxiv.org/abs/2611.34575](https://arxiv.org/abs/2611.34575)
**Summary:** Sage-Med-Preview is a 35B-parameter medical multimodal model with 3B activated parameters, trained through curated medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning. The authors report a 58.26% average score on 31 public multimodal benchmarks, exceeding the compared open-source medical and scientific models while noting remaining limitations in complex clinical reasoning and workflows.

---

### 3. Mixture-of-Loops Transformer
**Authors:** Lianghui Zhu, Shijie Wang, Xinggang Wang, Jinze Bai, Bo Wang, Xiang Bai
**arXiv:** [arxiv.org/abs/2611.34923](https://arxiv.org/abs/2611.34923)
**Summary:** Mixture-of-Loops Transformer selectively reuses key-value memory across depths and loops, while its U-shaped variant separates memory construction from prediction to skip unused decoder traversals. In the reported pretraining experiments, U-MoLT improves token efficiency over matched baselines and its hybrid decoding matches non-looped OLMo3 latency on the evaluated small models.

---

### 4. VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation
**Authors:** Xuanyu Zheng, Luoyuan Zhang, Yancheng Long, Haoyang Xu, Muxi Diao, Yuzhe Chen, Kaiyu Jiang, Bin Wen, Tingting Gao
**arXiv:** [arxiv.org/abs/2611.34237](https://arxiv.org/abs/2611.34237)
**Summary:** VibeVideoAgent gives coding agents training-free audiovisual feedback during video production, using short-lived perception contexts and staged previews to catch problems that successful program execution misses. Across 239 VibeVideoBench tasks, it improves holistic audiovisual quality for three evaluated agents, with the largest gains in audiovisual synchronization.

---

### 5. DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers
**Authors:** Lernie Li, Yuanliu Liu, Pengfei Xiong, Wei Zhang
**arXiv:** [arxiv.org/abs/2611.30844](https://arxiv.org/abs/2611.30844)
**Summary:** DyLoMo-DiT combines weight-shared middle-layer loops with sparse experts and dynamically allocates loop passes across diffusion noise levels. At matched budgets, the authors report lower ImageNet FID than DiT and DiT-MoE, while a scaled text-to-image model scores 0.714 on GenEval versus 0.673 for FLUX.1 with substantially fewer active parameters.

---

### 6. PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents
**Authors:** Feixiang Ruan, Guodong Lv, Kewei Zhang, Wenbo Huang, Yintianrun Zhang, Qiang Wang, Ruiyang Si, Shunyu Yang, Shulong Jiang, Weicheng Duan, Rui Ni, Jianxin Bi, Lekai Wang, Yuze Fan, Haobo Li, Zeliang Fu, Jiankun Zhang, Duomin Wang, Enze Xie, Daquan Zhou
**arXiv:** [arxiv.org/abs/2611.33144](https://arxiv.org/abs/2611.33144)
**Summary:** PyRUA-Dex learns programmatic dexterous manipulation policies without demonstrations by having coding agents explore skills in parallel, distill successful programs, and refine them under randomized layouts. The authors report a 72.9 score on Bench2Dex and 81.0% success on fully randomized DexJoCo, plus real-world piano and calligraphy experiments using two 22-DoF hands.

---

### 7. Improving and Expanding Video Editing Capabilities Without Videos
**Authors:** Ji Xie, Yanhao Jia, Xiangpeng Yang, Martin Q. Ma, Sihan Xu, Erik Cambria, Louis-Philippe Morency
**arXiv:** [arxiv.org/abs/2611.34941](https://arxiv.org/abs/2611.34941)
**Summary:** Image-to-Video Transfer improves pretrained video editors using only individual images, with an image editor guiding their predictions while they treat each image as a one-frame video. Experiments on three video editors report improved existing capabilities and new tasks while preserving temporal consistency, with leading results on OpenVE-Bench and the expanded OpenVE++ benchmark.

---

### 8. DocSEAM: Bidirectional Cross-Page Encoding for Multi-Page Document Understanding
**Authors:** Hoang-Nhat Nguyen, Chen Change Loy
**arXiv:** [arxiv.org/abs/2611.34420](https://arxiv.org/abs/2611.34420)
**Summary:** DocSEAM enriches each document page's visual tokens with information from its two neighbors through center-anchored masked attention and directional gates, without increasing the visual token count. The authors report leading results among evaluated open-weight models up to 10B parameters on five multi-page document VQA benchmarks, plus reduced sensitivity to page boundaries and improved cross-page localization.

---

### 9. Let Vision-Language Models Generate Images through Their Representations
**Authors:** JB Kim, Byungwoo Jeon, Kyungmin Lee, Hyeonmo Kang, Cheonbok Park, Shinyoung Joo, Jinwoo Shin, Jeonghoon Kim
**arXiv:** [arxiv.org/abs/2611.31237](https://arxiv.org/abs/2611.31237)
**Summary:** Integral turns a pretrained vision-language model into a unified understanding-and-generation model by sharing visual representations through hierarchical feature fusion and a lightweight generative stream. Controlled comparisons show that shared representations improve generative learning over separate representation spaces while preserving the pretrained model's understanding capability.

---

### 10. HOG-WAM: Improving Visual Robustness through Future Gradient Prediction
**Authors:** Boxuan Dong, Yupeng Qian, Ying Wu, Heshuai Li, Junhao Tan, Zhenxiong Tan, Weijia Wu, Weihao Yu
**arXiv:** [arxiv.org/abs/2611.34811](https://arxiv.org/abs/2611.34811)
**Summary:** HOG-WAM uses future Histograms of Oriented Gradients as auxiliary structural supervision during training, then removes the auxiliary module to preserve the original RGB-to-action inference architecture. The authors report improved robustness on RoboTwin-Plus and LIBERO Plus and higher average success across four physical Franka tasks under both clean and noisy observations.

---

### 11. EgoUseBench: Benchmarking Computer-Use Agents under Evolving First-Person Contexts
**Authors:** Yurun Chen, Biao Yi, Qihang Yu, Keting Yin, Shengyu Zhang
**arXiv:** [arxiv.org/abs/2611.34466](https://arxiv.org/abs/2611.34466)
**Summary:** EgoUseBench evaluates computer-use agents grounded in evolving first-person observations through 693 tasks built from over 74 hours of real-world recordings. Its online setting tests revised requirements, new observations, and agent-initiated clarification, with evaluated models showing average success rates 26.3% lower than in explicit-instruction Computer-Use tasks.

---

### 12. Playfulness as Feedback for Agentic Game Development
**Authors:** Weijia Mao, Kevin Qinghong Lin, Zhen Fang, Danze Chen, Dongxing Mao, Mike Zheng Shou
**arXiv:** [arxiv.org/abs/2611.33457](https://arxiv.org/abs/2611.33457)
**Summary:** Play2Evolve iteratively develops games through initialization, refinement, and evolution, using agent playtesting to improve functionality, visuals, and gameplay alongside generated assets. The authors report a GameCraft-Bench score of 60.05 and human overall-quality ratings of 3.67, exceeding the compared initialization and Play2Code baselines.

---

### 13. Agentic LongLive: Asynchronous Agentic Memory for Long Video Generation
**Authors:** Shaoteng Liu, Shuai Yang, Wei Huang, Luozhou Wang, Song Han, Yukang Chen
**arXiv:** [arxiv.org/abs/2611.34907](https://arxiv.org/abs/2611.34907)
**Summary:** Agentic LongLive maintains asynchronous text and image entity memory on separate GPUs for streaming video, reading revealed prompts rather than generated video so memory does not delay the stream or absorb visual errors. On LongStory-Online it improves persistent-state accuracy by 26.3 points over LongLive-2.0 with about 1% extra generation time on H100, and the full system streams at 34.3 FPS on an eight-B200 node.

---

### 14. AIRIS: Benchmarking Social Embodied Intelligence in Egocentric Streaming Videos
**Authors:** Yuchen Zhou, Hongsheng Wu, Jiayu Tang, Yunxuan Mao, Hanjing Ye, Shenghao Zhang, Jing Tang, Chun-Kai Fan, Yufei Huang, Yonggen Ling, He Zhang
**arXiv:** [arxiv.org/abs/2611.34347](https://arxiv.org/abs/2611.34347)
**Summary:** AIRIS evaluates online social embodied decisions using 8,000 expert-curated questions from 357 egocentric clips, giving models only the observation prefix available at each query. Evaluation of 45 models reveals premature intent guesses and fragmented abilities to jointly choose intervention timing, action domain, and concrete execution, despite strengths on isolated perception or reaction tasks.

---

### 15. DexEngine: Scaling Human Demonstrations into Physically Executable Whole-Robot Data
**Authors:** Wongyun Yu, Honggeun Kim, Donguk Lee, Minchan Kim, Kyoung Whan Choe, Minsu Cho
**arXiv:** [arxiv.org/abs/2611.33579](https://arxiv.org/abs/2611.33579)
**Summary:** DexEngine converts human manipulation demonstrations into physically executable arm-hand trajectories by combining reachable placement, arm-motion fitting, and residual reinforcement learning in simulation. From nine source datasets it produces 65,000 trajectories and 325,000 episodes across four dexterous hands, with improved tracking and policy-training results and over tenfold speed gains relative to the compared RL-based retargeting methods.

---

### 16. FoundSurface: Feedforward Ray-Based 3D Scene Surface Reconstruction from Unposed Images
**Authors:** Shenxing Wei, Jinxi Li, Zihui Zhang, Ajay Kumar, Wei Wang, Bo Yang
**arXiv:** [arxiv.org/abs/2611.34128](https://arxiv.org/abs/2611.34128)
**Summary:** FoundSurface reconstructs continuous 3D surfaces from unposed images by combining pretrained pointmap geometry, reference-view selection, ray-based cross-attention, and local raylet refinement. Trained on nine datasets, the model generalizes zero-shot to six unseen datasets and outperforms the compared baselines in geometric accuracy and preservation of fine detail.

---

### 17. High-Fidelity Image Matting with Pixel-Space Diffusion Transformers
**Authors:** Baihan Yang, Xin Lin, Yufan Wei, Baiang Li, Yuheng Liu, Juanxi Tian, Xiaohui Xie, Truong Nguyen
**arXiv:** [arxiv.org/abs/2611.34929](https://arxiv.org/abs/2611.34929)
**Summary:** PixelMatte adapts pretrained pixel-space diffusion transformers for single-pass alpha-matte prediction, jointly processing images, trimaps, and noisy mattes without extra condition encoders or adapters. Across four benchmarks and two backbones, it improves precision-sensitive matting and reduces SAD and gradient errors by 24-44% relative to RenderMatte on P3M-500-NP and AM-2K.

---

### 18. Target-Part Preference Optimization for Part-Aware 3D Generation
**Authors:** Zishan Qin, Rui Li, Zeyu Zhang, Sevvandi Kandanaarachchi, Lina Yao, Dong Gong
**arXiv:** [arxiv.org/abs/2611.30472](https://arxiv.org/abs/2611.30472)
**Summary:** Target-Part Preference Optimization adapts a pretrained part-aware 3D generator using limited annotated data, seed-paired flow trajectories, a reference-relative preference loss, and ground-truth flow supervision. Its medium-scale setting improves held-out Objaverse results over the pretrained generator and reported supervised fine-tuning baseline, while analyses find sensitivity to preference ordering and less consistent gains under distribution shift.

---

### 19. What Is Redundant at High Resolution? Efficient Attention and Feed-Forward Design for All-in-One Image Restoration
**Authors:** Dongheon Lee, DongJae Lee, Sewhan Chun, Chanseul Cho, Youngwook Kim, Youngmin Ro, Yonghyun Jeong
**arXiv:** [arxiv.org/abs/2611.33636](https://arxiv.org/abs/2611.33636)
**Summary:** HiGLR reduces high-resolution image-restoration redundancy with a learned finest-scale kernel, shared block routing at intermediate stages, and a dual-space feed-forward network. The authors report state-of-the-art restoration performance with up to a 4.24-fold inference speedup over existing methods.

---

### 20. Beyond the Happy Path: Generalizing Robot World Models from Simulated Failures
**Authors:** Zhiyue Zhao, Mingyu Liu, Bolin Zhang, Liyang Li, Guangyu Huang, Canyu Zhao, Jinchuan Shi, Haokai Zhang, Hao Chen, Chunhua Shen
**arXiv:** [arxiv.org/abs/2611.33925](https://arxiv.org/abs/2611.33925)
**Summary:** WorldReforge teaches robot world models about manipulation failures using 62,000 perturbed simulated trajectories and supervision focused on interaction regions and physical surface correspondence. On Cosmos3 Nano it reduces object-trajectory error by 28.2% overall and 35.0% on unseen objects, while simulation-only training also improves reconstruction on DROID and real failure videos.
