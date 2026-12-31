---
title: "Daily AI Papers — December 31, 2026"
date: 2026-12-31
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-31/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-models
  - computer-use
  - robotics
---

### 1. WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations
**Authors:** Suhwan Choi, Jaeyoon Jung, Seonghu Jeon, Woojin Cheong, MinSeo Kim, Tongmin Kim, Jin Hyeon Kim, Junsu Kim, Kyochul Jang, Junhyeok Choi, Hyunkoo Lee, Seungryong Kim, Youngjae Yu, Sunghwan Hong, Yunsung Lee
**arXiv:** [arxiv.org/abs/2612.47164](https://arxiv.org/abs/2612.47164)
**Summary:** WoRV-0 is a 9B vision-language model that learns from simulated demonstrations to remember observations, infer rules from action outcomes, and control a robot through text. The authors report 93.1% success on RoboMME after training on 26,000 simulated demonstrations.

---

### 2. Omni Agents' Last Exam
**Authors:** Jiahao Wang, Yize Zhang, Yukai Huang, Tong Wu, Qize Yang, Jiafu Tang, Zhongmou Ji, Jiaming Wang, An Ping, Junxian Zhang, Yinlong Zhou, Siyi Xie, Bofan Hua, Yiyan Ji, Jiangtao Wu, Yuxuan Wang, Jin Xu, Dayiheng Liu, Jiaheng Liu
**arXiv:** [arxiv.org/abs/2612.48994](https://arxiv.org/abs/2612.48994)
**Summary:** OmniALE benchmarks 88 professional workflows across eight domains in which agents must use both audio and video to deliver finished artifacts. The best configuration averaged 62.34 out of 100, and missing deliverables or failed verification gates accounted for 70.5% of zero scores.

---

### 3. Reelvolve: Recursively Self-Evolving Code-Video Agents
**Authors:** Merrick Lei, Yujia Zhang, Longbin Ji, Kaifei Wang, Xiaodi Li, Le Wang, Quande Liu, Xi Chen
**arXiv:** [arxiv.org/abs/2612.45391](https://arxiv.org/abs/2612.45391)
**Summary:** Reelvolve lets code-video agents run controlled experiments and revise their instructions, tools, or workflows to decide which aspects of video generation code should control. On the authors’ benchmark, it improved the initial agent’s overall score by 7.1% with MiniMax H3 and 6.0% with Seedance 2.5.

---

### 4. Learning the dynamics of clinical trajectories during hospitalization
**Authors:** The LYNIC Project Team
**arXiv:** [arxiv.org/abs/2612.47620](https://arxiv.org/abs/2612.47620)
**Summary:** LYNIC learns from hospital records by predicting the timing and representation of the next event, then combines observed and predicted events into a patient representation. The authors evaluated these representations on 606 tasks across two hospital cohorts, covering applications such as outcome prediction and retrieval of similar trajectories.

---

### 5. SkyCUA: Towards Real-Time Computer-Use Agents
**Authors:** Yuhan Guo, Pengfei Wang, Qiankun Shi, Feng Ji, Wang Qi, Yidong He, Sicong Xie, Guannan Zhang, Xin Jin, Wenjun Zeng
**arXiv:** [arxiv.org/abs/2612.48821](https://arxiv.org/abs/2612.48821)
**Summary:** SkyCUA pairs a fast policy that can predict a click in one pass with a slower reasoning policy for difficult steps, both using a shared frozen vision-language backbone. It reduced inference time across desktop, web, and mobile web tasks and beat the backbone’s native reasoning mode on most multi-step benchmarks.

---

### 6. PreciseGen: Enabling Precise Image Generation and Editing in Unified Multimodal Models
**Authors:** Yawen Luo, Nanxuan Zhao, Ziwen Chen, Difan Liu, Haitian Zheng, Krishna Kumar Singh, Yiran Xu, Tianfan Xue
**arXiv:** [arxiv.org/abs/2612.47191](https://arxiv.org/abs/2612.47191)
**Summary:** PreciseGen turns an image generation or editing request into a plan of object captions and bounding boxes, then uses that plan to guide where visual tokens are generated. Region-aware attention and position adjustments at box edges improved fine-grained control without adding trainable parameters.

---

### 7. Youtu-VL-GUI: A Compact GUI-Only Agent Toward High-Performance Computer Use
**Authors:** Zhixiang Wei, Yongxiang Hua, Yunhang Shen, Zhangquan Chen, Mingkong Tang, Haodong Lin, Zewen Ding, Zhouyang Jiang, Kai Wang, Deqiang Jiang, Yinsong Liu, Xin Li, Haoyu Cao, Zhengye Zhang, Shizhuo Hou, Cankun Guo, Jinliang Zeng, Hongze Shen, Xinghua Jiang, Shuangyin Liu, Kun Yin, Ke Li, Di Yin, Qianyu Li, Zhongpeng Cai, Bing Liu, Yunfei Wu, Xiaotian Li, Yanqiu Qu, Peng Li, Yi Zhang, Zhaoxu Zhong, Shunxing Zhong, Kaijing Chen, Huijun Cheng
**arXiv:** [arxiv.org/abs/2612.48633](https://arxiv.org/abs/2612.48633)
**Summary:** Youtu-VL-GUI uses only screenshots, mouse actions, and keyboard inputs to operate macOS, Windows, and Ubuntu. Trained on verified demonstrations and live desktop interactions, it reached 56.1% on OSWorld2.1 under GUI-only evaluation.

---

### 8. VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout
**Authors:** Kuang Wang, Yunxin Li, Zhaokai Sun, Zhenyu Liu, Yitian Rong, Longteng Zhao, Taihua Chen, Xuanyu Zhang, Yunrong Ma, Shuhan Zhang, Zhengjun Yue, Baotian Hu, Min Zhang, Haizhou Li
**arXiv:** [arxiv.org/abs/2612.46430](https://arxiv.org/abs/2612.46430)
**Summary:** VisualFD-27k pairs real-world videos with synthesized dialogue that can react to events as they unfold, yielding 27,300 hours of full-duplex interaction in Chinese and English. Fine-tuning MiniCPM-o 4.5 on the dataset raised its user-intent tracking score from 70% to 81% on the authors’ benchmark.

---

### 9. R-DiT: Recursive Diffusion Transformers
**Authors:** Hojung Jung, Youngrok Park, Sihyun Yu, Jaehyeong Jo, Sangwon Jang, Juhyeong Kim, Sangmin Bae, Se-Young Yun
**arXiv:** [arxiv.org/abs/2612.48479](https://arxiv.org/abs/2612.48479)
**Summary:** R-DiT repeats shared Transformer blocks within a denoising step, varying the number of repetitions over the sampling trajectory under a fixed compute budget. The authors report ImageNet FID scores of 2.25 with one unique Transformer block and 1.65 with three.

---

### 10. Does Looping Really Reduce Chain-of-Thought Length in Reasoning LLMs?
**Authors:** Xiaoyang Chen, Zefeng He, Xinyu Zhang, Yunkai Chai, Dehong Zheng, Jingyi Yang, Tong Zhu, Yafu Li, Yun Luo, Yu Cheng
**arXiv:** [arxiv.org/abs/2612.45939](https://arxiv.org/abs/2612.45939)
**Summary:** The authors compare shared and untied weights across six models to test whether parameter reuse itself shortens reasoning traces. With per-token compute held equal, untied variants were more accurate in every comparison and produced shorter responses overall, suggesting that extra compute explains the usual looping gains in this setup.

---

### 11. Learning Motion Correspondence for Generative Line-Art Inbetweening
**Authors:** Yinhan Zhang, Xuyi Yang, Haoran Mo, Yue Ma, Zeyu Wang, Anyi Rao
**arXiv:** [arxiv.org/abs/2612.47616](https://arxiv.org/abs/2612.47616)
**Summary:** SketchInbetween learns sparse point trajectories from the video synthesis objective to preserve stroke continuity between line-art keyframes. Its motion-aware attention cut attention computation by 50% without lowering quality on the ML240 benchmark.

---

### 12. VisionCoder: Reinforcing Physical Understanding by Reconstructing the World as Executable Code
**Authors:** Hongcheng Gao, Zelin Zheng, Alex Zhou, Jay Zhu, Shijia Ge, Yazhe Wang, Xiping Li, Jianshu Zeng, Di Wu, Lingyu He, Sihang Wu, Xiao He
**arXiv:** [arxiv.org/abs/2612.48731](https://arxiv.org/abs/2612.48731)
**Summary:** VisionCoder trains a multimodal model to reconstruct an interactive 3D object from a video as a program that can be checked in a physics engine. Although trained only on single-object reconstruction, it improved over the reported baselines in 3D reconstruction, spatial question answering, and robotic manipulation.

---

### 13. WorldBind: Surfel-Anchored Memory for Persistent World Generation
**Authors:** Zijie Wu, Wenbo Hu, Wangbo Yu, Kunhao Liu, Menghan Xia, Ying Shan, Xiang Bai
**arXiv:** [arxiv.org/abs/2612.47186](https://arxiv.org/abs/2612.47186)
**Summary:** WorldBind combines 3D surface elements with textures from trusted keyframes so a video world model can recall what a scene looked like from earlier viewpoints. It tracks correspondences in 2D and updates geometry only when views agree, reducing drift over repeated revisits while keeping memory compact.

---

### 14. WeaveWAM: Weaving Public Human and Robotic Data into a Causal World Action Model
**Authors:** Guanjie Chen, Runjia Qian, Zile Wang, Kai Zou, Jiaxing Li, Fan Wu, Yuhan Zhou, Boyi Jiang, Yunyi Li, Yuzhong Wu, Fan Xie, Yaokun Li, Xingyu Lai, Jihai Zhang, Zidong Wang, Ping Liu, Jingqi Tong, Yurong Mou, Zexiang Liu, Fei Kang, Mengyin An, Jiancheng He, Hua Xue, Bolun Wang, Yu Cheng, Yang Liu, Yaohui Wang, Yangguang Li
**arXiv:** [arxiv.org/abs/2612.48085](https://arxiv.org/abs/2612.48085)
**Summary:** WeaveWAM is a roughly 31B world action model trained from publicly available human and robot data, with reusable visual goals that let it update actions without generating new video each time. The authors report 96.37% on RoboTwin 2.0 and 90% and 80% success on two real-world dual-arm evaluations.

---

### 15. GoodRUA: A Practical Recipe for Efficient Post-Training of Robot-Use Agents
**Authors:** Jianlei Chang, Weiyu Guo, Xiangyu Xu
**arXiv:** [arxiv.org/abs/2612.44628](https://arxiv.org/abs/2612.44628)
**Summary:** GoodRUA directs rollout budgets toward tasks likely to yield useful learning signals and uses teacher corrections on unsuccessful trajectories to help agents get started on difficult tasks. Relative to Fast-RUA with the same initialization and number of updates, it increased informative rollout groups from 17.9% to 51.0% and sped up online training 2.42-fold.

---

### 16. StreamingR2V: Towards Long and Interactive Reference-to-Video Generation
**Authors:** Yiyang Cai, Nan Chen, Rongchang Xie, Dengsheng Chen, Junwen Pan, Chunyang Jiang, Xinyu Liu, Zihao Wang, Chang Liu, Wenhan Luo, Yike Guo
**arXiv:** [arxiv.org/abs/2612.46912](https://arxiv.org/abs/2612.46912)
**Summary:** StreamingR2V lets users add or remove subject references while a video continues generating, rather than fixing the cast before the clip starts. Its methods reduce carryover from previous subject identities and account for accumulating rollout errors, with reported gains on long-term consistency and adherence to cast changes.

---

### 17. Dory2.0 4B: A Looped Language Model That Teaches Itself
**Authors:** Faisal Ladhak, Shantanu Acharya, Adi Renduchintala, Brian Chmiel, Santiago Akle Serano, Simeng Sun, Krishna C Puvvada, Boris Ginsburg
**arXiv:** [arxiv.org/abs/2612.47240](https://arxiv.org/abs/2612.47240)
**Summary:** Dory2.0 reuses a recurrent block one to four times per token and distills knowledge from higher-loop versions of the same checkpoint into lower-loop versions. Increasing the loop count from one to four raised its average score across 13 benchmarks from 43.3 to 58.6 and reduced output length by 44%.

---

### 18. OCR Without Neural Nets
**Authors:** Xingsong Ye, Yanglin Huang, Pinxuan Chen, Yuanjie Chen, Zhixian Li, Jinzheng Li, Zhiheng Li, Chenyu Mu, Linnan Zhao, Haojie Zhang, Chenmin Yu, Weiyao Zhang, Yunyan Xiao, Conghan Yue, Shijie Li
**arXiv:** [arxiv.org/abs/2612.47867](https://arxiv.org/abs/2612.47867)
**Summary:** This OCR system uses classical image processing and learns only from fonts, making it possible to trace a transcription back to image evidence. It beat Tesseract on 16 of 35 tasks across three public benchmarks, although Tesseract performed better overall.

---

### 19. From Pixels to Sounds -- Towards Native Omni-Modal Understanding
**Authors:** Ningning Wang, Zhiyuan Han, Wenwen Tong, Hewei Guo, Haiwen Diao, Jiahao Wang, Lewei Lu, Ziwei Liu, Beier Zhu, Xun Yang
**arXiv:** [arxiv.org/abs/2612.46057](https://arxiv.org/abs/2612.46057)
**Summary:** NEO-Omni models audio, video, and text tokens in a shared backbone without separate modality encoders and aligns audio and video tokens on a common timeline. The 9B model outperformed Gemma 4 12B Unified on all ten audio and audio-video understanding benchmarks tested, by an average of 9.58 points.

---

### 20. The Data Foundations of Multimodal Intelligence: Part 1 Constructing Text and Visual Data for Pretraining and Mid-training
**Authors:** Di Yin, Junru Lu, Xinyi Dai, Lingfeng Qiao, Yunjia Xi, Qinglong Zhang, Yun Liu, Haoyu Cao, Zhijun Chen
**arXiv:** [arxiv.org/abs/2612.39124](https://arxiv.org/abs/2612.39124)
**Summary:** This survey traces how text and visual corpora are built for pretraining and mid-training, from web extraction and synthetic text to interleaved documents and videos. It compares what datasets ask models to predict and how examples are verified, showing why corpus size alone cannot establish evaluation separation or whether synthetic data contributes independent evidence.
