import onnxruntime as rt
import torch
from torchvision.transforms import v2
from PIL import Image
import numpy as np

sess = rt.InferenceSession("../model/model.onnx")

transform = v2.Compose(
    [
        v2.Resize((32, 32)),
        v2.ToImage(),
        v2.ToDtype(torch.float32, scale=True),
        v2.Normalize(mean=(0.4914, 0.4822, 0.4465), std=(0.2023, 0.1994, 0.2010)),
    ]
)


def predict(file):
    image = Image.open(file).convert("RGB")

    image = transform(image)
    image = image.unsqueeze(0)

    input_array = image.numpy().astype(np.float32)

    input_name = sess.get_inputs()[0].name
    outputs = sess.run(None, {input_name: input_array})

    predictions = outputs[0]
    predicted_class = np.argmax(predictions, axis=1)[0]

    return int(predicted_class)
