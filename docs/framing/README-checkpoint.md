# Framing Gate Checkpoint Usage

1. Copy `checkpoint-tmpl.yaml` as `checkpoint-{project}.yaml` when starting a new Framing Gate
2. Update `current_phase` and flip `gates_passed` to `true` at the end of each phase
3. Add artifact paths to `artifacts_generated` as they are created
4. Update `next_action` with the next phase description
5. On `/clear` or session resume, read checkpoint to restore Framing Gate progress
