# Disposable panel lab

Use the manual **Linux panel lab** workflow in a public repository with standard GitHub-hosted Ubuntu runners. Do not run the guest script on a workstation or existing server. It installs third-party software as root and modifies services. No cloud credentials, account signup, persistent storage, public ingress or artifacts are required. KVM availability is not guaranteed. The experiment is separate from the normal build.

The workflow runs isolated Debian guests using outbound NAT. Scripts for third-party panels are fetched from vendors at run time and may change. Review them before repeating. The OceanoHub archive hash is pinned. Memory probes sample the whole guest. HTTP clients keep cookies within a batch series and accept self-signed loopback certificates. They do not sign in. A red job means the protocol was incomplete. Inspect the last LAB markers before interpreting any result. Low-memory probes may fail by design.

See [results and limitations](../../docs/COMPARE.md).