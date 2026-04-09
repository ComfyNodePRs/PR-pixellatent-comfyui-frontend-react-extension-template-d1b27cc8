import json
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

    nodes.EXTENSION_WEB_DIRS[project_name] = os.path.join(workspace_path, "dist")
    print(
        f"[ComfyUI Frontend React Extension Template] Registered web directory for '{project_name}'"
    )
else:
    print(
        "[ComfyUI Frontend React Extension Template] WARNING: dist directory not found. Run 'npm run build' inside ui/."
    )


# Define the custom node
class ButtonNode:
    def __init__(self):
        pass

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {},
            "optional": {},
            "hidden": {},
        }

    RETURN_TYPES = ()
    RETURN_NAMES = ()
    FUNCTION = "process"
    CATEGORY = "ui"
    OUTPUT_NODE = True

    def process(self):
        return {}


NODE_CLASS_MAPPINGS["ButtonNode"] = ButtonNode
