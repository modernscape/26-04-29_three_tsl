import { attribute, float, vec3, positionLocal } from "three/tsl"

// @ts-ignore
import { PointsNodeMaterial } from "three/examples/jsm/nodes/Nodes.js"

const velocity = attribute("velocity", "vec3") as any
const dt = float(1.0)

const animatedPosition = positionLocal.add(velocity.mul(dt))
const material = new PointsNodeMaterial()
material.positionNode = animatedPosition

export default material
