// BPM sync constants — imported by scenes and Composition alike (no circular dep)
// Formula: frames_per_beat = (fps * 60) / bpm
export const FPS = 30;
export const BPM = 120;
export const FRAMES_PER_BEAT = (FPS * 60) / BPM; // 15 frames
export const FRAMES_PER_BAR  = FRAMES_PER_BEAT * 4; // 60 frames (4/4 time)
