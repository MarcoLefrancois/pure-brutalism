/** Every number of the players' look, in one place. `look.html` turns them live; what is kept there is written back here. */
export const LOOK = {
  /** Three flat bands of light. `edges`: how squarely a face must turn to the lamp to leave the shade, then to be fully lit (-1 to 1). */
  cel: { shade: 0.26, mid: 0.62, light: 1, edges: [-0.05, 0.42] as [number, number] },
  /** A painting already holds its own shading: how much the lamps tint it, and how much of it shows without them. */
  painted: { tint: 0.62, self: 0.16 },
  /** The neon edge, in the colour of the club. `from`: 0 facing the lens, 1 seen edge on. A body made in code takes a little more. */
  rim: { painted: 0.5, made: 0.5, from: 0.7 },
  /** Bare steel, told from paint by how grey and how bright it is. `shine`: the hard highlight and its thinner echo. `dark`: the black band a polished plate reflects. */
  steel: { shine: 0.36, dark: 0.35, grey: 0.34, bright: 0.05 },
  /** The thin highlight on painted plates. */
  gloss: 0.3,
  /** The black contour: a share of the height of the picture, kept between two widths in metres. `fine`: how much of it is left on hands and forearms. */
  outline: { share: 0.0019, least: 0.017, most: 0.034, fine: 0.6 },
  /** A blow turns the whole man this colour for an instant. `most`: 1 would hide him entirely. */
  flash: { colour: [1.25, 1.08, 0.7] as [number, number, number], most: 0.4 },
  /** The stands stay behind the men: how much light and how much colour they keep. */
  stands: { light: 0.62, colour: 0.6 },
  /** The dark disc under the boots. */
  contact: { opacity: 0.78 },
};

/** The same numbers as the graphics chip reads them, shared by every man: one change shows on all of them. */
export const DIALS = {
  bands: { value: [0, 0, 0] }, edges: { value: [0, 0] }, rimFrom: { value: 0 }, steelLook: { value: [0, 0, 0, 0] }, gloss: { value: 0 },
  outline: { value: [0, 0, 0, 0] }, flashColour: { value: [0, 0, 0] }, stands: { value: [0, 0] },
  /** Height of the picture one metre ahead of the lens: `Stage.render` keeps it up to date. */
  view: { value: 0.61 },
};
/** Sends LOOK to the chip. Needed only after changing it. */
export function tune(): void {
  const { cel, rim, steel, outline, stands } = LOOK;
  DIALS.bands.value = [cel.shade, cel.mid, cel.light]; DIALS.edges.value = [...cel.edges]; DIALS.rimFrom.value = rim.from; DIALS.steelLook.value = [steel.shine, steel.dark, steel.grey, steel.bright]; DIALS.gloss.value = LOOK.gloss;
  DIALS.outline.value = [outline.share, outline.least, outline.most, outline.fine]; DIALS.flashColour.value = LOOK.flash.colour; DIALS.stands.value = [stands.light, stands.colour];
}
tune();
