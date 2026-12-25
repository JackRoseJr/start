// Every library is vendored in ./vendor ; nothing loads from a CDN.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export { THREE, GLTFLoader, GLTFExporter, mergeVertices, mergeGeometries };
