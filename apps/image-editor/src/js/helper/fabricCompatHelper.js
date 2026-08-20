/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Adapters over the fabric APIs whose shape changes between majors
 */
import { classRegistry, config, FabricImage, FabricObject, filters } from 'fabric';

/**
 * The fabric APIs below were removed, renamed or made promise-based in fabric 6.
 * Routing every call site through this module keeps the rest of the editor on
 * one stable signature, so a fabric major upgrade is a change to this file
 * rather than a change spread over twenty.
 *
 * Current target: fabric 7.
 */

/**
 * Custom filter classes registered by the editor, by name
 * fabric 4 kept these on fabric.Image.filters; fabric 6+ has no writable
 * filter namespace, so the editor keeps its own and mirrors it into
 * classRegistry for toObject/fromObject round-trips.
 * @type {Object.<string, Function>}
 */
const customFilters = {};

/**
 * Load an image from a url as a fabric image
 * @param {string} url - Image url
 * @param {Object} [options] - Image options, including crossOrigin
 * @returns {Promise<FabricImage>}
 */
export function loadImageFromURL(url, options = {}) {
  const { crossOrigin = null, signal, ...imageOptions } = options;

  return FabricImage.fromURL(url, { crossOrigin, signal }, imageOptions);
}

/**
 * Set the background image of a canvas
 * fabric 6 removed setBackgroundImage: the background is a plain property now,
 * and a url has to be loaded before it can be assigned.
 * @param {Canvas} canvas - Canvas to set the background image on
 * @param {FabricImage|string} img - Image instance or image url
 * @param {Object} [options] - Image options, including crossOrigin
 * @returns {Promise<FabricImage>} The background image as placed on the canvas
 */
export function setCanvasBackgroundImage(canvas, img, options = {}) {
  const loaded = typeof img === 'string' ? loadImageFromURL(img, options) : Promise.resolve(img);

  return loaded.then((image) => {
    if (image && typeof img !== 'string') {
      image.set(options);
    }
    canvas.backgroundImage = image;
    canvas.renderAll();

    return canvas.backgroundImage;
  });
}

/**
 * Clone a fabric object
 * @param {FabricObject} object - Object to clone
 * @returns {Promise<FabricObject>}
 */
export function cloneObject(object) {
  return object.clone();
}

/**
 * Get the pointer position of an event in canvas (scene) coordinates
 * fabric 6 split getPointer() into getScenePoint() and getViewportPoint().
 * @param {Canvas} canvas - Canvas the event happened on
 * @param {Event} event - Pointer event
 * @returns {{x: number, y: number}}
 */
export function getScenePointer(canvas, event) {
  return canvas.getScenePoint(event);
}

/**
 * Rotate a point around an origin
 * fabric 6 removed fabric.util.rotatePoint; Point#rotate replaces it.
 * @param {Point} point - Point to rotate
 * @param {Point} origin - Point to rotate around
 * @param {number} radians - Angle to rotate by
 * @returns {Point}
 */
export function rotatePointAround(point, origin, radians) {
  return point.rotate(radians, origin);
}

/**
 * Get a fabric image filter class by name
 * @param {string} name - Filter class name, e.g. 'Blur'
 * @returns {?Function} Filter class, or undefined when there is no such filter
 */
export function getImageFilterClass(name) {
  return customFilters[name] || filters[name];
}

/**
 * Register a custom image filter class under a name
 * @param {string} name - Filter class name
 * @param {Function} FilterClass - Filter class
 */
export function registerImageFilterClass(name, FilterClass) {
  customFilters[name] = FilterClass;
  classRegistry.setClass(FilterClass, name);
}

/**
 * Enable or disable WebGL filtering
 * @param {boolean} enabled - Whether WebGL filtering is enabled
 */
export function setGlFilteringEnabled(enabled) {
  config.enableGLFiltering = enabled;
}

/**
 * Set the default objectCaching for every fabric object
 * fabric 6 reads defaults from the class rather than the prototype, so the
 * fabric 4 trick of assigning to Object.prototype no longer has any effect.
 * @param {boolean} enabled - Whether objects cache their rendering
 */
export function setObjectCachingDefault(enabled) {
  FabricObject.ownDefaults.objectCaching = enabled;
}
