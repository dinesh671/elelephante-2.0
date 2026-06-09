import aws_cdk as core
import aws_cdk.assertions as assertions

from elephante_python.elephante_python_stack import ElephantePythonStack

# example tests. To run these tests, uncomment this file along with the example
# resource in elephante_python/elephante_python_stack.py
def test_sqs_queue_created():
    app = core.App()
    stack = ElephantePythonStack(app, "elephante-python")
    template = assertions.Template.from_stack(stack)

#     template.has_resource_properties("AWS::SQS::Queue", {
#         "VisibilityTimeout": 300
#     })
