---
title: "Daily AI Papers — December 28, 2026"
date: 2026-12-28
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-28/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - speech-models
  - agent-harnesses
  - model-efficiency
---

### 1. Angle-Scheduled Muon: Replacing Implicit Step Decay with an Explicit Schedule
**Authors:** Chengxiang Huang, Haopeng Zhang, Rui Dai, Kaikui Liu, Xiangxiang Chu, Piotr Koniusz
**arXiv:** [arxiv.org/abs/2612.34357](https://arxiv.org/abs/2612.34357)
**Summary:** Angle-Scheduled Muon keeps Muon’s orthogonalized update direction but explicitly sets each update’s magnitude as a fraction of the current weight norm. The authors report improvements over Muon and its recent variants on language modeling and image classification, with no extra orthogonalization or gradient evaluations.

---

### 2. FunAudioLLM: Voice Understanding and Generation Foundation Models for Natural Interaction Between Humans and LLMs
**Authors:** Keyu An, Qian Chen, Chong Deng, Zhihao Du, Changfeng Gao, Zhifu Gao, Yue Gu, Ting He, Hangrui Hu, Kai Hu, Shengpeng Ji, Yabin Li, Zerui Li, Heng Lu, Haoneng Luo, Xiang Lv, Bin Ma, Ziyang Ma, Chongjia Ni, Changhe Song, Jiaqi Shi, Xian Shi, Hao Wang, Wen Wang, Yuxuan Wang, Zhangyu Xiao, Zhijie Yan, Yexin Yang, Bin Zhang, Qinglin Zhang, Shiliang Zhang, Nan Zhao, Siqi Zheng
**arXiv:** [arxiv.org/abs/2407.04051](https://arxiv.org/abs/2407.04051)
**Summary:** FunAudioLLM pairs SenseVoice, which recognizes speech, emotions, and audio events, with CosyVoice, which generates speech with control over language, timbre, and speaking style. The authors release the models and code and demonstrate applications including speech-to-speech translation, spoken chat, and expressive narration.

---

### 3. Speak, Plan, Switch: A Benchmark and Interactive Agent Harness for Acting on Evolving User Intent
**Authors:** Geyi Fan, Yuji Wang, Yi Su, Tong Zhang, Shilin Ma, Mu Lin, Peilang Zou, Yansong Tang
**arXiv:** [arxiv.org/abs/2612.37610](https://arxiv.org/abs/2612.37610)
**Summary:** Talk2Switch tests whether robots can respond to spoken revisions and switch goals without resetting the physical scene. The SHINE harness uses shared, time-indexed scene memory and a fine-tuned action model; the authors report gains of 63.83 percentage points for goal-switch instruction success and 41.19 points for spoken interaction success over their respective baselines.

---

### 4. NumericBridge: Mitigating Numerical Discrepancies in Existing GPU and NPU Stacks at Scale
**Authors:** Xinyuan Xie, Zheng Yu, Ruijie Zhang, Yibo Feng, Peizheng Yuan, Yexing Zhang, Xinfei Deng, Shuncai Wang, Liang Zhang, Tian Ding, Xiang Li, Bingyi Jing, Benyou Wang
**arXiv:** [arxiv.org/abs/2612.41334](https://arxiv.org/abs/2612.41334)
**Summary:** NumericBridge is an open-source framework for diagnosing and correcting numerical discrepancies between GPU and NPU stacks during inference, supervised fine-tuning, and reinforcement learning. Its authors report that a community library of reusable measurements and tests contains 1,109 cases and 279 validated repairs.

---

### 5. Don't Just Flag Errors, Show Models a Way Forward - SteerGen: Steering LLM agents with data-temporal policies
**Authors:** Debangshu Banerjee, Hrishi Sunder, Changming Xu, Gagandeep Singh
**arXiv:** [arxiv.org/abs/2612.39241](https://arxiv.org/abs/2612.39241)
**Summary:** SteerGen uses a declarative language for policies that span multiple tool calls and checks whether a proposed action still allows the agent to finish in compliance. When it blocks an action, it suggests corrections or prerequisites; the authors report up to an 18.4-percentage-point gain in task completion over the strongest baseline.

---

### 6. Skydive Duo: Bridge, Don't Swallow -- Differentiable Latent Bridging for Drift-Free Multimodality and Full-Duplex Speech
**Authors:** Qize Yu, Ziteng Cui, Yue Chen, Hongming Chen, Haojun Zhang, Duyu Chen, Jiarui Lu, Wenxuan Song, Yan Qin, Minghua He, Zetian Song, Yuran Wang, Jade Yang, Bowen Ping, Zeyu Zhu, Xianming Liu, Haoang Li, Xiaofan Li, Ping Luo, Zijian Wang, Yi Zou, Shuchang Zhou
**arXiv:** [arxiv.org/abs/2612.27098](https://arxiv.org/abs/2612.27098)
**Summary:** Skydive Duo connects a frozen language model to a small speech model through differentiable low-rank projections while keeping separate histories for simultaneous listening and speaking. The authors report unchanged text behavior, updates to under 1% of parameters, and a 160 ms first-audible response in their full-duplex setup.

---

### 7. Obs2Act: Co-Evolving Reusable Tools and Task Experience from Structured Execution Feedback
**Authors:** Weiyao Zhang, Guojin Zhong, Yue Han, Qirong Wen, Yunbo Tao, Shikun Yang, Conghan Yue, Xingsong Ye, Zhineng Chen
**arXiv:** [arxiv.org/abs/2612.40783](https://arxiv.org/abs/2612.40783)
**Summary:** Obs2Act revisits robot execution logs to turn planning lessons into text memory and to create or repair executable perception tools. Across three real-robot tasks, three iterations raised overall success by 40 percentage points and reduced amortized tokens per successful trial by 44.3% versus text memory alone.

---

### 8. Basil 1B: Building a Reasoning Diffusion Language Model with Resource-Efficient Training
**Authors:** Andrea Miele, Riccardo Tripodi, Robin Faro, Kimon Protopapas, Aurelien Lucchi, Ilija Bogunovic
**arXiv:** [arxiv.org/abs/2612.37545](https://arxiv.org/abs/2612.37545)
**Summary:** Basil 1B is a block-diffusion language model trained from scratch for reasoning in mathematics, code, and science, with pretraining and fine-tuning using about 89 billion tokens and 1,500 H200 GPU-hours. The authors report that it matches larger diffusion models on four reasoning benchmarks and generates about 900 tokens per second on one H200 at its best accuracy.

---

### 9. Love an Elephant, Write Larger Numbers: Subliminal Traces Carry the Meaning of a Trait
**Authors:** Keuntae Kim, Beomseok Lee, Yong Suk Choi
**arXiv:** [arxiv.org/abs/2612.40074](https://arxiv.org/abs/2612.40074)
**Summary:** When prompted to love different animals, two language models generated larger three-digit numbers for heavier animals, even though the output task had nothing to do with animals. The authors traced the effect through internal representations and found that a preference learned in the weights left distinct traces without the same weight ordering.

---

### 10. UniVA-Skill: A Full-Stack Agent Harness for Video Production Automation
**Authors:** Minghui Guo, Linghao Liu, Meng Luo, Bobo Li, Hao Fei
**arXiv:** [arxiv.org/abs/2612.37753](https://arxiv.org/abs/2612.37753)
**Summary:** UniVA-Skill turns a video brief into a reviewable storyboard and only lets media tools run against a plan that a person approved. In two paired examples, its films met 16 of 16 brief criteria versus 11 for direct generation, though one planned continuous camera move still contained a cut.

---

### 11. MinervaE: Training an Open-Source Multilingual MoE with Two Pivot Languages
**Authors:** Luca Moroni, Raffaele Pisano, Bruno Francesco Nocera, Luca Gioffré, Marina Iuliana Aur, Elena Marafatto, Alberte Fernández-Castro, Francesco Ortame, Roberto Navigli
**arXiv:** [arxiv.org/abs/2612.27322](https://arxiv.org/abs/2612.27322)
**Summary:** MinervaE is an open multilingual mixture-of-experts model with 20 billion total parameters and 3 billion active per token, trained on approximately 8.3 trillion tokens across 24 European languages with English and Italian as pivots. The authors release the training data and intermediate checkpoints and report strong results on Italian language and cultural benchmarks.

---

### 12. TRACER: Temporal Response-Aware Calibration for Error Reduction in Quantized Causal World Models
**Authors:** Yufeng Yuan, Shuaiting Li, Jiahao Wang, Jingye Chen, Qiuyu Wang, Hao Ouyang, Yujun Shen, Haibin Shen, Yao Yao
**arXiv:** [arxiv.org/abs/2612.35525](https://arxiv.org/abs/2612.35525)
**Summary:** TRACER targets quantization errors in a causal video world model’s key-value cache by prioritizing channels whose errors most affect future frames. In W4A8 experiments, the authors report improved visual quality over the quantized baselines, with up to 30.7% lower latency and 59.0% lower peak memory relative to BF16.

---

### 13. Motion World Models for Robot Control
**Authors:** Xiang Li, Yichi Zhang, Kanchana Ranasinghe, Ryan Burgert, Michael S. Ryoo
**arXiv:** [arxiv.org/abs/2612.41448](https://arxiv.org/abs/2612.41448)
**Summary:** Motion World Models predict future RGB frames, pixel motion, and relative depth from the current RGB observations and a language instruction. A transformer maps the predictions’ internal features directly to action chunks, and the authors report higher robot task success than baselines including RGB-only world models.

---

### 14. Towards Everyday Egocentric Assistants: Benchmarking Memory Across Recurring Daily Experiences
**Authors:** Juhyun Park, Hyunjun Jang, Seungwon Lim, Sunghwan Kim, Junhee Cho, Dongwook Choi, Minseok Kang, Dongha Lee, Jinyoung Yeo
**arXiv:** [arxiv.org/abs/2612.32646](https://arxiv.org/abs/2612.32646)
**Summary:** EgoSandbox assembles multi-day first-person recordings into configurable routines, and EgoDays uses it to test whether assistants can recall the right event across similar days. The best memory method reached 43.4% accuracy compared with 77.7% when given the evidence frames, and analysis showed difficulty identifying the correct day even when relevant evidence had been kept.

---

### 15. BenchSage: Building Executable Agent Benchmarks from Plain-Language Requests
**Authors:** Yixuan Tang, Yi Yang
**arXiv:** [arxiv.org/abs/2612.40707](https://arxiv.org/abs/2612.40707)
**Summary:** BenchSage converts plain-language requests into executable agent benchmarks using a library distilled from 1,167 papers and repositories, with independent reviews of plans and finished tasks. Across 30 coding and scientific discovery benchmarks, the authors report better task discrimination and split-half reliability than the compared benchmark builders.

---

### 16. UniLatent: Scalable Latent Alignment Across Heterogeneous Image and Video VAEs
**Authors:** Zihao He, Songhua Liu
**arXiv:** [arxiv.org/abs/2612.40750](https://arxiv.org/abs/2612.40750)
**Summary:** UniLatent builds a shared latent hub that lets 13 image and video VAEs exchange representations without routing through pixels or training every pair of codecs. Its two-hop routes matched fully trained pairwise bridges on unseen video, and the authors report up to a 4.12-fold video speedup on an NPU.

---

### 17. Where Ribs Meet Walls: Junction Evidence for CAD Agents on Partially Scanned Thin-Walled Parts
**Authors:** Shaocong Dong, Xiangjun Gao, Lihe Ding, Ping Yin, Dan Xu
**arXiv:** [arxiv.org/abs/2612.40423](https://arxiv.org/abs/2612.40423)
**Summary:** JunctionAgent compares individual CAD seams with partial scans and tells the agent where ribs, walls, or other features do not meet as expected, including when the scan is inconclusive. In paired tests on 112 thin-walled parts, it reduced junction errors from 615 to 217 relative to a frontier coding agent at similar runtime.

---

### 18. HOI-World: Joint Video and 4D Geometry Generation for Hand-Object Interaction
**Authors:** Shaocong Dong, Lihe Ding, Feiyu Yao, Chenxiao Yang, Li Yi, Dan Xu
**arXiv:** [arxiv.org/abs/2612.40471](https://arxiv.org/abs/2612.40471)
**Summary:** HOI-World jointly generates future video and aligned 4D point clouds to forecast how a hand will interact with an object. The authors report more consistent contact and less hand-object interpenetration than prior motion generators, and show that distinct prompts produce different futures from the same first frame.

---

### 19. AF-JEV: Audio-Faithful JEV Models That Keep Listening as They Learn New Skills
**Authors:** Yang Liu, Yifeng Fan, Li Wan, Yiteng Huang, Florian Pinel, Yong Xu, Jinxi Guo, Surya Appini, Ankur Bansal, Yangyang Shi, Saurabh Adya, Ming Sun, Florian Metze, Ahmed Aly
**arXiv:** [arxiv.org/abs/2612.38166](https://arxiv.org/abs/2612.38166)
**Summary:** AF-JEV adapts an audio model to new single-pass judgment tasks using replay examples whose answers depend on vocal emphasis. The authors report a 5.2-point improvement over matched replay on same-text stress pairs without a detectable penalty to other skills.

---

### 20. SIFT-4D: Learning Selective Transfer for Feed-forward 4D Reconstruction and Tracking in Real-world Videos
**Authors:** Xunzhi Zheng, Dan Xu
**arXiv:** [arxiv.org/abs/2612.40950](https://arxiv.org/abs/2612.40950)
**Summary:** SIFT-4D uses motion-aware filtering and a reinforcement learning policy to adjust how much pseudo-labeled real-world video supervises a model during training. The authors report reductions in world-coordinate tracking error of 47.6% on Stereo4D and 12.1% on WorldTrack relative to compared methods.
