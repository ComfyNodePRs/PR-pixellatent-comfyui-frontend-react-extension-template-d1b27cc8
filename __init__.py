import os

from aiohttp import web

import nodes
import server

NODE_CLASS_MAPPINGS = {}
__all__ = ["NODE_CLASS_MAPPINGS"]

workspace_path = os.path.dirname(__file__)
dist_path = os.path.join(
    workspace_path, "dist", "comfyui_frontend_react_extension_template_ext"
)

print(f"[ComfyUI Frontend React Extension Template] workspace: {workspace_path}")
print(f"[ComfyUI Frontend React Extension Template] dist path: {dist_path}")
print(
    f"[ComfyUI Frontend React Extension Template] dist exists: {os.path.exists(dist_path)}"
)

if os.path.exists(dist_path):
    server.PromptServer.instance.app.add_routes(
        [
            web.static("/comfyui_frontend_react_extension_template_ext/", dist_path),
        ]
    )

    project_name = os.path.basename(workspace_path)

    try:
        from comfy_config import config_parser

        project_config = config_parser.extract_node_configuration(workspace_path)
        project_name = project_config.project.name
        print(
            f"[ComfyUI Frontend React Extension Template] project name from pyproject.toml: {project_name}"
        )
    except Exception as e:
        print(
            f"[ComfyUI Frontend React Extension Template] Could not load project config, using '{project_name}': {e}"
        )

    nodes.EXTENSION_WEB_DIRS[project_name] = os.path.join(workspace_path, "dist")
    print(
        f"[ComfyUI Frontend React Extension Template] Registered web directory for '{project_name}'"
    )
else:
    print(
        "[ComfyUI Frontend React Extension Template] WARNING: dist directory not found. Run 'npm run build' inside ui/."
    )
