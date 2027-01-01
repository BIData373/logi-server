import schemathesis

INT32_MIN = -2_147_483_648
INT32_MAX = 2_147_483_647


def _clamp_numbers(node):
    if isinstance(node, dict):
        if node.get("type") in ("integer", "number"):
            node.setdefault("minimum", INT32_MIN)
            node.setdefault("maximum", INT32_MAX)
        for value in node.values():
            _clamp_numbers(value)
    elif isinstance(node, list):
        for item in node:
            _clamp_numbers(item)


@schemathesis.hook
def before_load_schema(context, raw_schema):
    _clamp_numbers(raw_schema)
