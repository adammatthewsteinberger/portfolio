---
title: AI Payroll Processor (GPT-5)
subtitle: 20 Microservices, Four Human-Approved Phases, One Irreversible Step
description: "An AI-assisted payroll platform from end to end: 20 microservices across four human-approved phases on private AKS, with the final submission modeled as irreversible. The architecture was production-ready at day 45, and a junior developer trained in parallel now owns it."
category: AI Solutions
heroTitle: AI Payroll Processor (GPT-5)
heroSubtitle: Azure Microservices, RAG, and Human-in-the-Loop Gating on Every Phase
technologies:
  - GPT-5
  - Azure Service Bus
  - RAG
  - Microsoft Graph API
  - Python
  - Onion Architecture
  - Terraform
  - Helm
  - Kustomize
  - Private AKS
  - GitOps
  - Excel Automation
duration: 45-day architecture handoff; co-led through 2026
status: completed
challenge: An enterprise client needed its automated payroll processing redesigned. The manual workflows were error-prone and slow, and they could not grow with the business. The client wanted an architecture its internal team could build, with accuracy and compliance in view.
solution: "I led the project discovery and the architectural design, and turned the first requirements into a production-ready implementation plan on Azure microservices. I designed a Retrieval-Augmented Generation (RAG) pipeline that scans Outlook and SharePoint data, with specifications for vector databases, LLM-driven processing, Excel automation and Microsoft Graph API integration."
results: "Within 45 days I delivered an implementation package: architectural design, technical specifications, boilerplate repositories, Azure resource provisioning and a complete JIRA Scrum board decomposition. The documentation and development roadmap let junior developers carry out the full implementation on their own, with little senior oversight."
techStack: "The Azure cloud platform, with Service Bus for the event-driven architecture, GPT-5 for document processing, Python for the backend services and Microsoft Graph API for SharePoint and Outlook integration. It also includes Excel automation, vector databases for the RAG implementation and ADP API connectivity."
architecture: "Azure microservices with Service Bus messaging, a RAG pipeline for document processing, Onion Architecture to keep the layers separate, and several human-in-the-loop checkpoints for quality assurance. The services are fully containerized, with CI/CD pipelines for automated deployment."
lessons: "Thorough discovery and process engineering come before technical implementation. Breaking the work into actionable user stories and writing thorough documentation make a team handoff succeed and keep the system maintainable."
---

# AI Payroll Processor (GPT-5)

## Project Overview

A 45-day enterprise project to architect and design an automated payroll processing system on AI technology and Azure cloud infrastructure. The work covered discovery, architectural design and implementation planning. It turned manual, error-prone workflows into a detailed roadmap for a scalable system, and the deliverable was a complete implementation package for the client's development team.

## The Challenge

The enterprise client had several problems with its existing payroll system:

- **Manual bottlenecks**: Data entry and validation took a great deal of time
- **Error-prone workflows**: Payroll calculations carried a high risk of human error
- **Scalability**: The system could not handle growing business volume
- **Compliance**: Accuracy for regulatory requirements was hard to keep
- **Data integration**: Several data sources needed complex coordination
- **Heavy oversight**: People had to supervise and step in constantly

## Technical Solution

### Discovery and process engineering
I applied process engineering methods to:
- Diagnose client pain points through stakeholder interviews
- Analyze existing workflows and find where they could improve
- Document the current-state architecture and data flows
- Define the future-state requirements and success criteria

### Azure-based RAG architecture
I designed a system with:

- **Retrieval-Augmented Generation pipeline**: Document processing with GPT-5
- **Azure Service Bus integration**: Event-driven communication between microservices
- **Microsoft Graph API**: Access to Outlook and SharePoint data
- **Vector database storage**: Search and retrieval tuned for context-aware processing
- **Excel automation**: Automated payroll data generation and formatting
- **ADP API integration**: Direct connection to the payroll processing system

### Key technical components

**RAG document processing pipeline**: Scans documents from Outlook and SharePoint and uses GPT-5 for extraction. A vector database stores them for efficient retrieval and context-aware processing.

**Azure Service Bus event coordination**: Event-driven orchestration of the whole payroll process, from the start of document scanning through validation to the final output.

**Microsoft Graph API integration**: Connections to SharePoint document libraries and Outlook email folders, for automated document retrieval and processing.

**Human-in-the-loop validation**: Checkpoints for quality assurance, joined to LLM-powered anomaly detection, so the data is accurate before final processing.

**Excel automation and ADP integration**: Automated report generation and a direct API connection to ADP for submitting payroll data.

## Project Management and Delivery

### Documentation
I wrote:
- **Executive summary**: Business impact and ROI analysis
- **Technical architecture**: System design and component interactions
- **API documentation**: Interface specifications and usage examples
- **Deployment guide**: Step-by-step infrastructure setup and configuration
- **User manual**: End-user workflows and troubleshooting procedures

### Agile project decomposition
I structured the whole project with JIRA Scrum:
- **Epics**: Major system components (RAG Pipeline, API Integration, UI Development)
- **Features**: Specific functionality within each epic
- **User stories**: Development tasks with acceptance criteria
- **Tasks**: Technical implementation details and subtasks

### Team enablement
I designed the handoff to junior developers:
- **Boilerplate repositories**: Pre-configured project templates
- **Azure resource provisioning**: Complete infrastructure setup documentation
- **Permission management**: Security and access requirements in detail
- **Development environment**: A containerized setup for consistent development

## Results and Impact

### Technical deliverables
- **Complete architecture design**: End-to-end system design from document ingestion to ADP integration
- **Implementation specifications**: Detailed technical specifications for GPT-5 document processing
- **Scalable blueprint**: A microservices architecture designed to absorb significant growth in transaction volume without a redesign
- **Monitoring framework**: A design for observability and alerting

### Business impact
- **45-day delivery**: From concept to a complete implementation roadmap
- **Team enablement**: Junior developers can execute on their own with thorough documentation
- **Lower risk**: Detailed architectural planning reduces implementation risk and uncertainty in the timeline
- **Cost**: The design allows efficient allocation of resources and less development overhead

### Quality assurance features
- **Human-in-the-loop validation**: Checkpoints at the critical decisions
- **LLM-powered anomaly detection**: Identification of unusual patterns
- **Multi-layer validation**: Data verified at each processing stage
- **Audit trail**: Complete transaction logging for compliance and debugging

## Technical Architecture

### Microservices components
1. **Document scanning service**: Automated retrieval from Outlook and SharePoint
2. **RAG processing service**: GPT-5 document understanding and extraction
3. **Validation service**: Human-in-the-loop review and approval workflows
4. **Output generation service**: Excel automation and report generation
5. **ADP integration service**: Secure API connection and data transmission
6. **Monitoring service**: Real-time observability and alerting

### Azure infrastructure
- **Service Bus**: Event-driven communication between microservices
- **Functions**: Serverless processing for specific tasks and triggers
- **Storage**: Blob storage for documents and processed data
- **Key Vault**: Secure management of API keys and connection strings
- **Monitor**: Logging and performance tracking
- **DevOps**: CI/CD pipelines for automated deployment and testing

## Security and Compliance

### Data protection
- **Encryption at rest**: All stored data is encrypted with Azure managed keys
- **Encryption in transit**: TLS 1.3 for all API communications
- **Access controls**: Role-based permissions with least privilege
- **Audit logging**: Tracking of all data access and modifications

### Compliance features
- **SOX compliance**: Financial controls and audit trail requirements
- **GDPR compliance**: Data privacy and right to deletion
- **Industry standards**: Adherence to payroll processing regulations
- **Regular audits**: Automated compliance checking and reporting

## Scale and Engineering (2026)

The 45-day handoff from discovery to architecture grew into a co-led platform build. The figures below come from the repository itself.

- **20 microservices across four phases**, each phase gated by a human-in-the-loop approval before it advances, with the final submission step modeled as **irreversible**
- **Monorepo, onion architecture**: shared libraries for contracts, models, repositories, services, controllers, adapters, factories and an internal SDK, so 20 deployable services share one dependency graph and one build (about 420k lines, 2,891 files)
- **Document and data AI pipeline**: source retrieval from the document management system, AI-directed spreadsheet correction operations, earnings generation and AI review, report generation and review, and human-approved finalization
- **Full IaC ownership**: Terraform modules (AKS, networking, container registry, key vault, monitoring, identity) across dev and prod, Kubernetes base and overlay manifests, 20 Helm charts on a shared library chart, GitOps continuous delivery
- **10 CI/CD workflows**: build, quality gates, integration, contract testing, IaC validate and apply, identity provisioning, dev and prod deploy, and a scheduled security suite
- **585 Python test modules** across unit, integration, contract, e2e and smoke tiers
- **Security remediation at scale**: resolved IaC policy findings, moved every AI service call off app-held credentials and onto the [AI governance gateway](/work/ai-governance-gateway), then deleted the role assignments and secret stubs that were no longer needed
- **Operational hardening**: fixed workload-identity failures in event-driven autoscaling, tuned node pool capacity under real payroll load, built an operator console with per-service health and idle-state visibility, and drove image promotion by digest through GitOps

Client identity, payroll rules and commercial terms are withheld.

## Key Learnings

### Process engineering
- **Discovery first**: Understand the existing processes thoroughly before the technical design
- **Stakeholder alignment**: Regular communication keeps the scope in bounds and wins buy-in
- **Incremental delivery**: Phases reduce risk and bring early feedback
- **Documentation quality**: Good documentation carries a team through a transition

### Technical architecture
- **Event-driven design**: Service Bus gives loose coupling and scalability
- **RAG implementation**: Vector databases retrieve context for LLMs efficiently
- **Human-in-the-loop**: Human oversight at the right points improves the accuracy of the AI and the trust placed in it
- **Microservices**: Independent deployment and scaling make the system more resilient

### Project management
- **Agile method**: The Scrum framework allows flexibility and quick iteration
- **Team empowerment**: Good decomposition lets junior developers contribute well
- **Knowledge transfer**: A structured handoff keeps the system in good hands
- **Client partnership**: Working together builds trust and keeps everyone aligned

The project joins AI technology to sound engineering practice and delivers in a short time. The documentation, the team enablement and the sustainable architecture serve the client after the first implementation is done.
