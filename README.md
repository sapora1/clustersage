# ClusterSage

### AI-Powered Kubernetes Incident Investigation Platform

ClusterSage is an AI-powered incident investigation platform designed to help engineers understand, debug, and resolve Kubernetes production incidents.

It combines Cloudflare Workers AI and Agents SDK with a Go-based Kubernetes observability service to collect cluster evidence, correlate signals, identify probable root causes, and recommend remediation steps.

## Architecture

```text
                 User
                  |
                  v
          React Chat Interface
                  |
                  v
       Cloudflare Agent (TypeScript)
                  |
          LLM + Investigation
                  |
          Tool / API Invocation
                  |
                  v
       Go Kubernetes Observability Service
                  |
       +----------+-----------+
       |          |           |
       v          v           v
   Kubernetes  Observability  Trace Backend
   API Server   Sources       (Jaeger/Tempo)
       |          |           |
       v          v           v
    Pods       Metrics       Distributed
    Events     Logs          Traces
    Nodes      Resources
    Deployments
       |
       v
  Normalized Incident Evidence
       |
       v
  Cloudflare Agent
       |
       v
  Root Cause Analysis
       |
       v
  Incident Report
```

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Agent Runtime | Cloudflare Agents SDK |
| LLM | Llama 3.3 via Workers AI |
| Agent Coordination | Cloudflare Workflows |
| Conversation State | Durable Objects |
| Incident Storage | Cloudflare D1 |
| Kubernetes Integration | Go |
| Kubernetes Client | client-go |
| Metrics | Prometheus |
| Logs | Kubernetes API / Loki |
| Distributed Tracing | OpenTelemetry / Jaeger / Tempo |
| Containerization | Docker |
| Deployment | Kubernetes / Cloudflare Workers |

---

# Development Roadmap

## Phase 1: Cloudflare AI Agent

- [x] Initialize Cloudflare Agents SDK project.
- [x] Create React chat interface.
- [x] Integrate Workers AI.
- [x] Connect Llama 3.3.
- [x] Implement basic conversational interaction.
- [ ] Add structured incident investigation responses.

## Phase 2: Go Kubernetes Observability Service

Build an independent Go service responsible for connecting to Kubernetes clusters and collecting operational information.

### 2.1 Project Setup

- [ ] Initialize Go module.
- [ ] Integrate Kubernetes `client-go`.
- [ ] Implement Kubernetes client configuration.
- [ ] Support local kubeconfig authentication.
- [ ] Support in-cluster authentication.
- [ ] Implement connection health checks.
- [ ] Add namespace and cluster discovery.
- [ ] Implement structured logging.
- [ ] Add graceful shutdown and context cancellation.

### 2.2 Kubernetes Resource Discovery

Collect information about the state of Kubernetes resources.

- [ ] Pods
- [ ] Deployments
- [ ] ReplicaSets
- [ ] StatefulSets
- [ ] DaemonSets
- [ ] Services
- [ ] Ingresses
- [ ] Nodes
- [ ] Namespaces
- [ ] ConfigMaps
- [ ] PersistentVolumeClaims
- [ ] Jobs and CronJobs

For each resource, capture relevant information:

- Resource name and namespace.
- Current status and desired state.
- Labels and annotations.
- Creation timestamp.
- Owner references.
- Container information.
- Restart counts.
- Resource requests and limits.

### 2.3 Kubernetes Events

Collect Kubernetes events to understand what happened before and during an incident.

- [ ] Retrieve namespace-level events.
- [ ] Retrieve cluster-level events.
- [ ] Filter events by resource.
- [ ] Capture Warning and Normal events.
- [ ] Capture event timestamps and involved objects.
- [ ] Track reasons such as:
  - OOMKilling
  - BackOff
  - FailedScheduling
  - FailedMount
  - Unhealthy
  - ImagePullBackOff
  - FailedCreate
- [ ] Correlate events with affected workloads.
- [ ] Implement time-window filtering.

### 2.4 Container Logs

Build a log collection interface.

- [ ] Retrieve current container logs.
- [ ] Retrieve previous container logs.
- [ ] Support multi-container pods.
- [ ] Support namespace and pod filtering.
- [ ] Support time-window filtering.
- [ ] Support tail limits.
- [ ] Capture timestamps.
- [ ] Handle terminated containers.
- [ ] Handle unavailable logs.
- [ ] Implement log size limits and pagination.

### 2.5 Resource Utilization and Metrics

Integrate Kubernetes Metrics API and Prometheus.

- [ ] Collect pod CPU utilization.
- [ ] Collect pod memory utilization.
- [ ] Collect container-level resource utilization.
- [ ] Collect node CPU and memory utilization.
- [ ] Compare usage against configured requests and limits.
- [ ] Identify memory pressure.
- [ ] Identify CPU throttling.
- [ ] Identify pod resource saturation.
- [ ] Collect historical metrics from Prometheus.
- [ ] Support time-series queries.

### 2.6 Distributed Tracing

Integrate OpenTelemetry-compatible tracing backends.

- [ ] Integrate Jaeger or Grafana Tempo.
- [ ] Retrieve traces for a service.
- [ ] Filter traces by service name.
- [ ] Filter traces by time range.
- [ ] Retrieve trace spans.
- [ ] Identify slow spans.
- [ ] Identify failed spans.
- [ ] Extract error attributes.
- [ ] Identify service dependencies.
- [ ] Correlate traces with logs using trace IDs.
- [ ] Identify latency propagation across services.

Note: Kubernetes does not automatically store application distributed traces. ClusterSage will need an instrumented application and an accessible tracing backend.

### 2.7 Unified Evidence Collection

Create a common evidence model so that the AI agent doesn't need to understand individual Kubernetes APIs.

- [ ] Normalize resource information.
- [ ] Normalize events.
- [ ] Normalize logs.
- [ ] Normalize metrics.
- [ ] Normalize traces.
- [ ] Include source and collection timestamps.
- [ ] Preserve resource references.
- [ ] Handle missing and incomplete data.
- [ ] Add evidence time-window metadata.

## Phase 3: Go Service API

Expose the observability capabilities through HTTP APIs.

Initial API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Service health |
| GET | `/api/v1/clusters` | Discover clusters |
| GET | `/api/v1/namespaces` | List namespaces |
| GET | `/api/v1/pods` | Retrieve pod information |
| GET | `/api/v1/deployments` | Retrieve deployments |
| GET | `/api/v1/events` | Retrieve Kubernetes events |
| GET | `/api/v1/logs` | Retrieve container logs |
| GET | `/api/v1/metrics` | Retrieve resource metrics |
| GET | `/api/v1/traces` | Retrieve distributed traces |
| POST | `/api/v1/investigations` | Collect incident evidence |

Additional requirements:

- [ ] API request validation.
- [ ] Pagination.
- [ ] Time-window filtering.
- [ ] Consistent error responses.
- [ ] Request timeouts.
- [ ] Authentication and authorization.
- [ ] API documentation.
- [ ] Rate limiting.

## Phase 4: AI Investigation Engine

Connect the Cloudflare Agent to the Go observability service.

- [ ] Define investigation tools.
- [ ] Implement pod status tool.
- [ ] Implement event retrieval tool.
- [ ] Implement log retrieval tool.
- [ ] Implement metrics retrieval tool.
- [ ] Implement trace retrieval tool.
- [ ] Allow the agent to select tools based on user questions.
- [ ] Collect evidence before generating conclusions.
- [ ] Correlate logs, metrics, events and traces.
- [ ] Generate root cause hypotheses.
- [ ] Validate hypotheses against available evidence.
- [ ] Distinguish confirmed findings from assumptions.
- [ ] Generate recommended diagnostic actions.

## Phase 5: Incident Management and Memory

- [ ] Introduce persistent incident IDs.
- [ ] Store incident metadata.
- [ ] Store investigation history.
- [ ] Store collected evidence references.
- [ ] Maintain investigation hypotheses.
- [ ] Track incident status.
- [ ] Maintain conversation context.
- [ ] Support follow-up questions.
- [ ] Support multiple concurrent incidents.
- [ ] Generate incident summaries.
- [ ] Maintain an audit trail of investigation actions.

## Phase 6: Cloudflare Workflows

Introduce durable multi-step incident investigation.

- [ ] Create investigation workflow.
- [ ] Implement evidence collection steps.
- [ ] Implement retryable API calls.
- [ ] Handle partial collection failures.
- [ ] Add investigation timeouts.
- [ ] Support workflow status tracking.
- [ ] Persist investigation progress.
- [ ] Support workflow recovery.
- [ ] Generate final incident reports.

## Phase 7: Security and Reliability

- [ ] Implement Kubernetes RBAC.
- [ ] Use read-only cluster permissions by default.
- [ ] Secure communication between Cloudflare and Go service.
- [ ] Avoid exposing kubeconfig credentials.
- [ ] Redact secrets from logs and collected evidence.
- [ ] Implement request authentication.
- [ ] Add audit logging.
- [ ] Implement collection limits.
- [ ] Add integration tests.
- [ ] Add failure and timeout tests.
- [ ] Add observability for ClusterSage itself.

## Phase 8: Deployment and Documentation

- [ ] Containerize the Go service.
- [ ] Create Kubernetes deployment manifests.
- [ ] Create Helm chart.
- [ ] Configure service discovery.
- [ ] Configure Prometheus integration.
- [ ] Configure Jaeger/Tempo integration.
- [ ] Add sample Kubernetes cluster.
- [ ] Create end-to-end demo scenarios.
- [ ] Document architecture and data flow.
- [ ] Publish deployment instructions.

---

# Initial Demo Scenarios

The first end-to-end demonstration should support these scenarios:

### Scenario 1: OOMKilled Pods

User: "Why is my payment-service restarting?"

ClusterSage should:

1. Identify affected pods.
2. Inspect restart counts and termination reasons.
3. Retrieve previous container logs.
4. Collect memory utilization.
5. Inspect Kubernetes events.
6. Correlate the evidence.
7. Generate a probable root cause and recommendations.

### Scenario 2: High Service Latency

User: "Why is my checkout service responding slowly?"

ClusterSage should:

1. Identify the affected service.
2. Retrieve service metrics.
3. Query distributed traces.
4. Identify slow spans.
5. Identify downstream dependencies.
6. Correlate errors with logs.
7. Report the probable source of latency.

### Scenario 3: Pod Scheduling Failure

User: "Why are my pods stuck in Pending?"

ClusterSage should:

1. Identify pending pods.
2. Inspect scheduling events.
3. Inspect node capacity.
4. Check resource requests.
5. Identify taints, tolerations and affinity constraints.
6. Explain the scheduling failure.

---

# Project Goal

Build an AI-powered Kubernetes incident investigation platform that combines multiple observability signals to help engineers move from incident symptoms to evidence-backed root cause hypotheses.

**Core principle: Collect evidence first. Reason second. Recommend actions third.**

ClusterSage should never invent cluster observations or claim to have verified a root cause without supporting evidence.

The initial Go service will operate in read-only mode. Automated remediation is intentionally outside the initial scope.
