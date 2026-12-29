---
layout: archive
title: "Projects"
permalink: /projects/
author_profile: true
---

## 1) Muse Glimmer 1.0 and 1.5: open-source releases of a 30B on-device agentic model
Role: OSS contributor for Day-0 support<br/>
Paper: [Arxiv](https://arxiv.org/abs/2610.24628)<br/>
Blog: [Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5), [Muse Glimmer 1.0](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model), [Hugging Face](https://huggingface.co/blog/muse-glimmer)<br/>
Models: [Muse Glimmer 1.5](https://huggingface.co/collections/meta-models/muse-glimmer-15), [Muse Glimmer 1.0](https://huggingface.co/collections/meta-models/muse-glimmer)<br/>
Docs: [Developer docs](https://dev.meta.ai/docs/muse-glimmer), [Quantization](https://dev.meta.ai/docs/muse-glimmer/quantization), [Getting started](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md)<br/>
Code: [muse-inference](https://github.com/meta-models/muse-inference), [TorchTitan PR #4118](https://github.com/pytorch/torchtitan/pull/4118)

### Summary:

* The architecture of Muse Glimmer (the 128K context length is for 1.0; version 1.5 supports more than 1M tokens):

![Muse Glimmer architecture](/images/projects/muse-glimmer-architecture.png)

Muse Glimmer is an open-weights 30B model for agentic workflows and coding, released under Apache 2.0. It combines multi-step reasoning, tool use, and image understanding in one model that runs locally on a single consumer GPU or a supported Mac. Version 1.5 adds stronger coding and agentic performance, video input, and a context of more than 1M tokens.

For version 1.0, I am one of the authors of the technical report, and I added Hugging Face checkpoint conversion for the model to TorchTitan. For version 1.5, I worked on preparing, testing, and publishing the checkpoints on Hugging Face, updating the developer docs, and working with inference partners on support for the new model.

* Muse Glimmer 1.5 comes in full precision and in two 4-bit versions trained with quantization-aware distillation (QAD). Each one has a matching DFlash-2 drafter for speculative decoding:

| Checkpoint | Size (model + drafter) | Best for |
| --- | --- | --- |
| [BF16](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) + [drafter](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-assistant) | 59.6 GB + 5.5 GB | Research and fine-tuning |
| [NVFP4](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-NVFP4) + [drafter](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant) | 17.4 GB + 1.9 GB | SGLang and vLLM on NVIDIA Blackwell GPUs |
| [INT4](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4) + [drafter](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4-assistant) | 16.0 GB + 1.8 GB | Engine authors and custom converters |
| [GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF) (drafter included) | 17.4 GB + 1.9 GB | llama.cpp on Apple Silicon, CPUs, and most GPUs |
| [ExecuTorch](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-ExecuTorch) | Varies by target | muse-inference |

* Partner support for 1.5: [vLLM](https://vllm.ai/blog/2026-12-21-muse-glimmer-1-5), [SGLang](https://docs.sglang.io/cookbook/autoregressive/Meta/MuseGlimmer1.5), [Ollama](https://ollama.com/library/muse-glimmer-1.5), [LM Studio](https://lmstudio.ai/models/muse-glimmer-1.5), [Unsloth](https://unsloth.ai/docs/models/muse-glimmer), and [LiteRT-LM](https://huggingface.co/blog/litert-community/muse-glimmer-1p5-in-litertlm).

<hr style="border:2px solid gray">


## 2) PorchEye: a 9B vision-language model that watches your porch and shows you what it saw
Role: Lead and developer<br/>
Award: [1st place, Hugging Face post-training track, White Circle Halo Competition](https://whitecircle.com/halo/competition/submissions)<br/>
Demo: [Live app](https://porchlight-vision-vault.lovable.app), [YouTube](https://youtu.be/k8VpvS9v-2s)<br/>
Model and data: [Writeup](https://huggingface.co/spaces/Crashbandicoote2/porcheye), [Model](https://huggingface.co/Crashbandicoote2/porcheye-qwen3.5-9b), [Dataset](https://huggingface.co/datasets/Crashbandicoote2/porcheye-sft)<br/>
Code: [GitHub](https://github.com/AlirezaShamsoshoara/halo/tree/work)

### Summary:

* A short demo video is available on YouTube:

{% include youtubePlayer_porcheye.html %}

PorchEye reads timestamped frames from a home camera and writes a log of visitors, deliveries, vehicles, and animals. Asked "Show me the package", it returns the frame and the box that show it. I post-trained Qwen3.5-9B with [Halo](https://github.com/whitecircle/halo) on one H100, using supervised fine-tuning and offline GRPO. On the test set, event F1 rose from 0.80 to 0.98, and false alarms on quiet clips dropped from 24.2% to 0.4%.

<hr style="border:2px solid gray">


## 3) Muse Spark Open: open-weights release of an 816B mixture-of-experts model
Role: OSS contributor for Day-0 support<br/>
Blog: [Build with Muse Spark Open](https://dev.meta.ai/resources/blog/build-with-muse-spark-open) (co-author)<br/>
Announcement: [Meta AI Research](https://research.meta.ai/blog/muse-spark-open), [PyTorch](https://pytorch.org/blog/muse-spark-open/)<br/>
Models: [Hugging Face collection](https://huggingface.co/collections/meta-models/muse-spark-open)<br/>
Docs: [Developer docs](https://dev.meta.ai/docs/muse-spark-open)<br/>
Code: [TorchTitan PR #5431](https://github.com/pytorch/torchtitan/pull/5431), [TorchTitan issue #6038](https://github.com/pytorch/torchtitan/issues/6038)

### Summary:

* The architecture of Muse Spark Open:

![Muse Spark Open architecture](/images/projects/muse-spark-open-architecture.png)

Muse Spark Open is the open-weights version of Muse Spark: an 816B-parameter mixture-of-experts model that activates 42B parameters per token, takes text, image, video, and audio input, and holds a 1M-token context. I co-authored the developer launch post, which covers how to run, deploy, and post-train the model. I also added the model to TorchTitan's list of supported models, tested its LoRA fine-tuning recipes, and reported a crash when saving the final checkpoint.

* Partner support at launch: [vLLM](https://vllm.ai/blog/2026-10-15-muse-spark-open), [SGLang and Miles](https://www.lmsys.org/blog/2026-10-15-meta-muse-spark-open), and [NVIDIA](https://developer.nvidia.com/blog/scale-agentic-coding-workflows-with-metas-muse-spark-open-on-nvidia-gb300-nvl72/).

<hr style="border:2px solid gray">


## 4) Meta cookbooks: post-training Muse Glimmer with SFT and RL
Role: Lead and main developer for OSS<br/>
Code: [Meta OSS Cookbook](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training), [Meta Model API Cookbook](https://github.com/meta-models/meta-model-cookbook)<br/>
RL recipes: [TitanRL](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training/rl/titanrl/data-analyst), [TRL](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training/rl/trl/data-analyst), [OpenEnv x TitanRL](https://github.com/openenv/OpenEnv/tree/main/examples/titanrl_openenv)<br/>
SFT recipes: [Axolotl](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training/sft/axolotl), [TRL](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training/sft/trl), [Unsloth](https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/post-training/sft/unsloth)<br/>
API recipes: [Document generation](https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/04_doc_generation), [Perception grounding](https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/10_perception_grounding)

### Summary:

These are end-to-end, reproducible recipes for adapting the 30B Muse Glimmer model to your own task. In the RL recipes, the model learns to answer questions about CSV and log files with a bash tool, and the reward simply checks the number it writes. With TRL, accuracy on held-out tasks rises from 59-65% to 94-97% after 40 updates, across two seeds. In the SFT recipes, the model learns to answer questions about circuit diagrams. With Unsloth on one H100, exact match on held-out questions rises from 14% to 41-42%, mostly because the model learns the short answer style. Another example trains the model on a chess environment from OpenEnv.

<hr style="border:2px solid gray">


## 5) Muse robotics: from a voice request to robot motion
Role: Lead and main developer<br/>
Code: [GitHub](https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/14_muse_robotics)<br/>
Post: [LinkedIn](https://www.linkedin.com/posts/alireza-shamsoshoara_robotics-multimodalai-muse-activity-7513347445863604225-yf5q)

### Summary:

![Muse robotics: Reachy Mini, Muse, and a simulated robot arm (AI-generated illustration)](/images/projects/muse-robotics-hero.jpg)

This project started as a simple experiment with an AI model and a simulated robot, and became an interactive robotics experience at Meta Connect 2026. The first prototype paired Muse Spark with the MuJoCo simulator: the model turned a request into a validated, high-level plan, and deterministic robot skills handled the motion and checked the result. In the final version, Reachy Mini became the face, eyes, ears, and voice of the experience, and a simulated arm in MuJoCo acted as its virtual arm and hand.

* Visitors simply talked to Reachy, and each request went through these steps:
    * **Muse Voice** transcribed the spoken request.
    * **Muse Spark** selected a validated skill: a simulation task, taking a photo, or printing.
    * **SAM** (Segment Anything Model) highlighted the requested object on the screen for the visitor.
    * **The simulated arm** carried out the manipulation task in MuJoCo.
    * **Muse Image** turned an opt-in photo into a stylized keepsake.
    * **A connected printer** produced a physical photo that visitors could take home.

* The demo running at Meta Connect:

<video controls playsinline preload="none" poster="/images/projects/muse-robotics-connect-demo.jpg" style="width:100%;max-width:480px;">
  <source src="/images/projects/muse-robotics-connect-demo.mp4" type="video/mp4">
</video>

Muse Spark only chose from a fixed set of skills, while deterministic code controlled the arm and checked that each task was completed. All Muse and SAM models ran through APIs, so the work could focus on orchestration, interaction, safety, and the visitor experience. The project is also available as a reproducible recipe in Meta's public Model Cookbook, and it can run without a robot or other hardware.

<hr style="border:2px solid gray">


## 6) Up to 41% faster pre-training for DeepSeek-V3 with TorchTitan
Role: Lead and main contributor<br/>
Blog: [PyTorch](https://pytorch.org/blog/enabling-up-to-41-faster-pre-training-mxfp8-and-deepep-for-deepseek-v3-on-b200-with-torchtitan/), [Nebius](https://nebius.com/blog/posts/nebius-and-pytorch-partner-to-accelerate-frontier-moe-training-on-nvidia-blackwell)

### Summary:

* Training throughput on DeepSeek-V3 671B (figure from the PyTorch blog):

![DeepSeek-V3 671B training throughput](/images/projects/torchtitan-deepseek-v3-throughput.png)

In this joint work between the PyTorch team and Nebius, we trained DeepSeek-V3 mixture-of-experts models (16B and 671B) on a cluster of 256 NVIDIA B200 GPUs with TorchTitan. We tested two optimizations on top of a BF16 baseline: MXFP8 training with TorchAO, and faster expert communication with DeepEP. On the 671B model, DeepEP alone raised throughput from 651 to 859 tokens per second (+32%), and adding MXFP8 brought it to 918 (+41%). On the 16B model, MXFP8 matched BF16 convergence over 1,500 steps.

<hr style="border:2px solid gray">


## 7) OpenEnv: open-source environments and hackathons for agentic reinforcement learning
Role: Lead and main contributor<br/>
Code: [GitHub](https://github.com/openenv/OpenEnv)<br/>
Environments: [Snake](https://github.com/openenv/OpenEnv/tree/main/envs/snake_env), [Unity ML-Agents](https://github.com/openenv/OpenEnv/tree/main/envs/unity_env), [OpenApps](https://github.com/openenv/OpenEnv/tree/main/envs/openapp_env)<br/>
Demo: [Snake](https://huggingface.co/spaces/Crashbandicoote2/snake_env), [Unity](https://huggingface.co/spaces/Crashbandicoote2/unity_env), [OpenApps](https://huggingface.co/spaces/Crashbandicoote2/openapp_env), [Doom](https://huggingface.co/spaces/Crashbandicoote2/doom_env)<br/>
Hackathons: [San Francisco](https://huggingface.co/collections/openenv/agentic-rl-hackathon-sf-2026), [UC Berkeley](https://huggingface.co/collections/openenv/ucb-agentbeats-hackathon-openenv-special-track), [India](https://huggingface.co/collections/openenv/openenv-india-hackathon-top-100)

### Summary:

* Unity PushBlock, OpenApps, and Doom running as OpenEnv environments:

<img src="/images/projects/openenv-unity-pushblock.gif" alt="Unity PushBlock environment" width="32%"> <img src="/images/projects/openenv-openapps-demo.gif" alt="OpenApps environment" width="32%"> <img src="/images/projects/openenv-doom.gif" alt="Doom environment" width="32%">

OpenEnv is an open-source standard for publishing and using reinforcement learning environments, with a simple `reset`, `step`, and `state` interface. I contributed three environments to the project: the classic Snake game, a wrapper for Unity ML-Agents, and OpenApps, where an agent learns to use everyday apps. I also built a Doom environment, available as a demo. In 2026, I helped organize, mentor, and judge OpenEnv hackathons in San Francisco, at UC Berkeley, and in India.

<hr style="border:2px solid gray">


## 8) PyTorch Monarch and Lightning AI: large-scale training from a single notebook
Role: Lead and main contributor<br/>
Blog: [Monarch + Lightning AI](https://pytorch.org/blog/integration-idea-monarch/) (co-author), [Introducing PyTorch Monarch](https://pytorch.org/blog/introducing-pytorch-monarch/), [Introducing torchforge](https://pytorch.org/blog/introducing-torchforge/)<br/>
Code: [Notebooks](https://github.com/AlirezaShamsoshoara/monarch/tree/monarch_lightning_update_studio/examples/lightning_example_v6), [Monarch PR #3142](https://github.com/meta-pytorch/monarch/pull/3142), [torchforge PR #136](https://github.com/meta-pytorch/torchforge/pull/136)<br/>
Docs: [Monarch actors guide](https://meta-pytorch.org/monarch/stable/actors.html)

### Summary:

* How a Lightning Studio notebook drives a multi-node Monarch job (figure from the PyTorch blog):

![Monarch and Lightning AI architecture](/images/projects/monarch-lightning-architecture.png)

Monarch is a PyTorch framework for programming a whole GPU cluster from a single script. With Lightning AI, we made it possible to launch, change, and debug multi-node TorchTitan training from one interactive notebook, without setting up the job again after every code change. I built the example notebooks, wrote the Monarch actors guide, and fixed a code-sync bug in Monarch. I also improved the installation of torchforge, a PyTorch library for RL post-training.

<hr style="border:2px solid gray">


## 9) RL From Zero: reinforcement learning algorithms built from scratch
Role: Lead and main contributor<br/>
Blog: [Series](https://alirezashamsoshoara.github.io/blog/rl-from-zero/), [Medium](https://medium.com/@a.shamsoshoara/rl-from-zero-reinforcement-learning-built-from-scratch-6f7472215597), [Substack](https://ali1956283.substack.com/p/introducing-rl-from-zero)<br/>
Code: [GitHub](https://github.com/AlirezaShamsoshoara/RL-from-zero)

### Summary:

* Trained agents from the repository:

<video autoplay muted loop playsinline controls width="100%" poster="/assets/media/rl/rl-from-zero/rl-from-zero-announcement.png">
  <source src="/assets/media/rl/rl-from-zero/rl-from-zero-announcement.mp4" type="video/mp4">
</video>

RL From Zero is a personal open-source project and blog series that implements 13 reinforcement learning algorithms from scratch in PyTorch. It goes from tabular Q-learning to deep value-based methods, policy gradients, actor-critic methods, offline RL, and multi-agent RL. Each blog post explains one algorithm with interactive figures, the math worked through with real numbers, and code you can run.

<hr style="border:2px solid gray">


## 10) SwapTransformer: Highway overtaking tactical planner model via imitation learning on OSHA dataset
Paper: [IEEE-Access](https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10540008)<br/>
Dataset: [IEEE-Dataport](https://ieee-dataport.org/documents/osha-dataset-overtaking-simulated-highways).<br/>
Preprint: [Arxiv](https://arxiv.org/pdf/2401.01425.pdf)<br/>
Demo: [YouTube](https://www.youtube.com/watch?v=gNKsLh06eAg)<br/>
Code: [GitHub](https://github.com/VWIECCResearch/Swaptransformer)

### Abstract:

* A short video of the simulation and planner is available on YouTube:

{% include youtubePlayer_swaptransformer.html %}

This paper investigates the high-level decision-making problem in highway scenarios regarding lane changing and over-taking other slower vehicles. In particular, this paper aims to improve the Travel Assist feature for automatic overtaking and lane changes on highways. About 9 million samples including lane images and other dynamic objects are collected in simulation. This data; Overtaking on Simulated HighwAys (OSHA) dataset is released to tackle this challenge. To solve this problem, an architecture called SwapTransformer is designed and implemented as an imitation learning approach on the OSHA dataset. Moreover, auxiliary tasks such as future points and car distance network predictions are proposed to aid the model in better understanding the surrounding environment. The performance of the proposed solution is compared with a multi-layer perceptron (MLP) and multi-head self-attention networks as baselines in a simulation environment. We also demonstrate the performance of the model with and without auxiliary tasks. All models are evaluated based on different metrics such as time to finish each lap, number of overtakes,
and speed difference with speed limit. The evaluation shows that the SwapTransformer model outperforms other models in different traffic densities in the inference phase.

<hr style="border:2px solid gray">


## 11) FLAME (Fire Luminosity Airborne-based Machine learning Evaluation) Dataset: Aerial Imagery Pile burn detection using Deep Learning
Dataset: [IEEE-Dataport](https://ieee-dataport.org/open-access/flame-dataset-aerial-imagery-pile-burn-detection-using-drones-uavs).<br/>
Preprint: [Arxiv](https://arxiv.org/pdf/2012.14036.pdf).

### Implementation
In this project, we implemented two machine-learning approaches on the proposed dataset. First, a problem of 'Fire_vs_No-Fire' image classification is defined. Next, a second problem for the fire segmention is also considered including Ground Truth Mask data. The code for these approaches on the FLAME dataset is written in Python 3.6 using Tensorflow and Keras.
For more information about the **code** please visit the [Github repository](https://github.com/AlirezaShamsoshoara/Fire-Detection-UAV-Aerial-Image-Classification-Segmentation-UnmannedAerialVehicle).

### Abstract:

* A short sample video of the dataset is available on YouTube:

{% include youtubePlayer_Fire.html %}


Wildfires are one of the costliest and deadliest natural disasters in the US, causing damage to millions of hectares of forest resources and threatening the lives of people and animals. Of particular importance are risks to firefighters and operational forces, which highlights the need for leveraging technology to minimize danger to people and property. ***FLAME (Fire Luminosity Airborne-based Machine Learning Evaluation)*** offers a dataset of aerial images of fires along with methods for fire detection and segmentation which can help firefighters and researchers to develop optimal fire management strategies. This study provides a fire image dataset collected by drones during a prescribed burning of piled detritus in an Arizona pine forest. The dataset includes video recordings and thermal heatmaps captured by infrared cameras. The captured videos and images are annotated, and labeled frame-wise to help researchers easily apply their fire detection and modeling algorithms. This study also highlights solutions to two machine learning problems: (1) Binary classification of video frames based on the presence [and absence] of fire flames. An Artificial Neural Network (ANN) method was developed that achieved a 76% classification accuracy. (2) Fire detection using segmentation methods to precisely determine fire borders. A deep learning method is designed based on the U-Net up-sampling and down-sampling approach to extract a fire mask from the video frames. Our FLAME method approached a precision of 92%, and recall of 84%.

<hr style="border:2px solid gray">



## 12) UAV-Assisted Communication in Remote Disaster Areas Using Imitation Learning
Article: [IEEE](https://ieeexplore.ieee.org/abstract/document/9381488).<br/>
GitHub: [Repository](https://github.com/AlirezaShamsoshoara/Imitation-Learning-Behavioral-Cloning-UAV-Assisted-Communication).

### Implementation
The implementation is based on Imitation Learning (IL) via Behavioral cloning using a deep learning approach for UAV-Assisted Communication in Remote Disaster Areas. 
For more information about the **code** please visit the [Github repository](https://github.com/AlirezaShamsoshoara/Imitation-Learning-Behavioral-Cloning-UAV-Assisted-Communication).

### Abstract:

* A short sample video of the simulator and the process of imitation learning using Behavioral Cloning (BC) is available on YouTube:

{% include youtubePlayer_imitation_BC.html %}


The damage to cellular towers during natural and man-made disasters can disturb the communication services for cellular users. One solution to the problem is using unmanned aerial vehicles to augment the desired communication network. The paper demonstrates the design of a UAV-Assisted Imitation Learning (UnVAIL) communication system that relays cellular users’ information to a neighbor base station. Since the user equipment (UEs) are equipped with buffers with limited capacity to hold packets, UnVAIL alternates between different UEs to reduce the chance of buffer overflow, positions itself optimally close to the selected UE to reduce service time and uncovers a network pathway by acting as a relay node. UnVAIL utilizes Imitation Learning (IL) as a data-driven behavioral cloning approach to accomplish an optimal scheduling solution. Results demonstrate that UnVAIL performs similarly to a human expert knowledge-based planning in communication timeliness, position accuracy, and energy consumption with an accuracy of 97.52% when evaluated on a developed simulator to train the UAV.

<hr style="border:2px solid gray">

## 13) An Autonomous Spectrum Management Scheme for Unmanned Aerial Vehicle Networks in Disaster Relief Operations using Multi Independent Agent Reinforcement Learning
Article: [IEEE](https://ieeexplore.ieee.org/abstract/document/9046033).

### Implementation
In this project, we used the MARL approach using the Q learning for multi-independent Agents (UAVs). Each UAV operates in a separate region but all of them have the same goal. A centralized approach allocates them and distributes them in their regions then the UAVs autonomously find their best spots for throughput maximization. For more information about the **code** please visit the [Github repository](https://github.com/AlirezaShamsoshoara/Multi-Independent-Agent-Reinforcement-Learning-UAV-Autonomous-Spectrum-QLearning).

### Abstract:

* The system model of this paper is based on:
![Alt text](/images/system_Hybrid.JPG)
![Alt text](/images/system_Hybrid2.JPG)

This study investigates the problem of spectrum shortage in an unmanned aerial vehicle (UAV) network during critical missions such as wildfire monitoring, search and rescue, and disaster monitoring. Such applications involve a high demand for high-throughput data transmissions such as real-time video-, image-, and voice- streaming where the assigned spectrum to the UAV network may not be adequate to provide the desired Quality of Service (QoS). In these scenarios, the aerial network can borrow an additional spectrum from the available terrestrial networks in the trade of a relaying service for them. We propose a spectrum-sharing model in which the UAVs are grouped into two classes relaying UAVs that service the spectrum owner and the sensing UAVs that perform the disaster relief mission using the obtained spectrum. The operation of the UAV network is managed by a hierarchical mechanism in which a central controller assigns the tasks of the UAVs based on their resources and determines their operation region based on the level of priority of impacted areas and then the UAVs autonomously fine-tune their position using a model-free reinforcement learning algorithm to maximize the individual throughput and prolong their lifetime. We analyze the performance and the convergence for the proposed method analytically and with extensive simulations in different scenarios.

<hr style="border:2px solid gray">

## 14) A solution for Dynamic Spectrum Management in Mission-Critical UAV Networks using Team Q learning as a Multi-Agent Reinforcement Learning Approach
Article: [IEEE](https://ieeexplore.ieee.org/abstract/document/8824917).

### Implementation
In this project, we used team Q learning which is one of the approaches of reinforcement learning (RL) techniques for Multi-Agent (RL) problems. The implemented solution is available in Python. For more information about the **code** please visit the [Github repository](https://github.com/AlirezaShamsoshoara/Reinforcement_Learning_Team_Q_learnig_MARL_Multi_Agent_UAV_Spectrum_task).

### Abstract:
—In this paper, we study the problem of spectrum scarcity in a network of unmanned aerial vehicles (UAVs) during mission-critical applications such as disaster monitoring and public safety missions, where the preallocated spectrum is not sufficient to offer a high data transmission rate for real-time video streaming. In such scenarios, the UAV network can lease part of the spectrum of a terrestrial licensed network in exchange for providing relaying service. In order to optimize the performance of the UAV network and prolong its lifetime, some of the UAVs will function as a relay for the primary network while the rest of the UAVs carry out their sensing tasks. Here, we propose a team reinforcement learning algorithm performed by the UAV’s controller unit to determine the optimum allocation of sensing and relaying tasks among the UAVs as well as their relocation strategy at each time. We analyze the convergence of our algorithm and present simulation results to evaluate the system throughput in different scenarios.

* The system model of this paper is based on:
![Alt text](/images/system_solution_teamqlearning.JPG)

