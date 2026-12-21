"""Draws the four people in src/art: faces, hands and shoes are drawn once here, then placed on each body.

Run from the project folder: python scripts/draw-people.py
The chair, the street lamp, the bench and the sun (#props) and the masks (<defs>) already in each file are kept.
"""
import io
import re

DARK = '#1A1210'
CREASE = '<g fill="none" stroke="#5A3A22" stroke-opacity="0.5" stroke-linecap="round" stroke-linejoin="round" stroke-width="{w}">{d}</g>'


def place(x, y, turn=0, size=1, body='', flip=False):
    scale = f'{-size if flip else size} {size}'
    return f'<g transform="translate({x} {y}) rotate({turn}) scale({scale})">{body}</g>'


def path(d, fill='none', stroke='none', width=0, more=''):
    line = f' stroke="{stroke}" stroke-width="{width}"' if stroke != 'none' else ' stroke="none"'
    return f'<path d="{d}" fill="{fill}"{line} {more}/>'


# ---------- heads: centred on the skull, looking right ----------

FACE = ('M-70 18 C-82 -52 -36 -78 4 -76 C40 -74 62 -50 66 -26 C69 -16 68 -8 68 -3 '
        'C76 8 90 16 94 24 C95 33 84 36 76 36 C80 41 88 43 87 49 C86 53 80 54 79 56 C84 60 85 67 79 71 '
        'C80 78 82 86 74 93 C62 101 34 98 10 82 L-18 92 L-58 70 Z')
CROWN = 'M-80 10 C-86 -58 -46 -96 4 -94 C50 -92 77 -64 77 -28 C30 -32 -30 -22 -80 10 Z'
FRONT_BRIM = 'M52 -44 C86 -50 124 -44 146 -27 C150 -20 144 -15 136 -16 C110 -20 84 -20 60 -20 Z'
BACK_BRIM = 'M-66 -16 C-96 -14 -128 0 -146 18 C-148 27 -140 31 -132 28 C-110 18 -90 18 -72 18 Z'


def head_shape(back):
    return ''.join(path(d, 'SKIN') for d in (FACE, CROWN, BACK_BRIM if back else FRONT_BRIM))


def head_paint(back, cap, brim, badge, eye, line='#00000040'):
    brim_path = BACK_BRIM if back else FRONT_BRIM
    eyes = {
        # Open, looking ahead; tired, half closed; shut tight.
        'open': '<ellipse cx="50" cy="2" rx="12" ry="9" fill="#fff"/><circle cx="54" cy="2" r="6.5" fill="#1A1210"/><circle cx="56" cy="0" r="2" fill="#fff"/>'
                + path('M36 -3 Q48 -12 62 -5', stroke=DARK, width=4.5) + path('M34 -15 Q48 -25 64 -16', stroke='#3A2415', width=7),
        'low': '<ellipse cx="50" cy="4" rx="12" ry="8" fill="#fff"/><circle cx="53" cy="7" r="5.5" fill="#1A1210"/>'
               + path('M36 -4 H63 V5 H36 Z', fill='SKIN') + path('M36 4 Q49 1 62 6', stroke=DARK, width=5)
               + path('M38 15 Q48 21 58 16', stroke='#5A3A22', width=3.5, more='stroke-opacity="0.6"') + path('M34 -10 Q48 -19 64 -15', stroke='#3A2415', width=7),
        'shut': path('M36 2 Q48 12 61 4', stroke=DARK, width=5) + path('M34 -15 Q47 -13 63 -20', stroke='#3A2415', width=7),
    }[eye]
    mouth = {'open': 'M76 52 Q64 53 56 47', 'low': 'M78 51 Q66 49 57 54', 'shut': 'M78 51 Q66 48 56 55'}[eye]
    return ''.join([
        # Short hair below the cap, an ear, a little shade on the jaw.
        path('M-76 4 L-70 44 Q-52 52 -44 40 L-30 34 L-26 -14 Z', '#2B1B12', more='opacity="0.85"'),
        path('M-30 10 C-32 -8 -2 -10 -4 12 C-5 26 -14 38 -22 36 C-28 34 -29 24 -30 10 Z', 'SKIN'),
        CREASE.format(w=4, d='<path d="M-25 10 C-24 -2 -8 -2 -9 12 M-18 8 Q-10 16 -18 26"/>'),
        path('M-18 46 Q6 78 40 88 Q64 94 72 88 Q60 70 60 60 Q30 66 4 40 Z', '#3A2415', more='opacity="0.14"'),
        '<ellipse cx="40" cy="30" rx="15" ry="10" fill="#E8603C" opacity="0.2"/>',
        eyes,
        path(mouth, stroke='#7A2E22', width=5),
        CREASE.format(w=4, d='<path d="M76 34 Q69 32 70 25"/><path d="M62 62 Q70 66 76 62"/>'),
        path(CROWN, cap), path(brim_path, brim),
        path('M4 -94 C-12 -70 -14 -40 -10 -14 M4 -94 C30 -78 44 -52 46 -29', stroke=line, width=3.5),
        '<ellipse cx="3" cy="-92" rx="11" ry="6" fill="%s"/>' % brim,
        path('M-80 8 C-30 -24 30 -34 77 -30', stroke='#00000038', width=7),
        badge,
    ])


# ---------- hands: the wrist is at 0 0 and the fingers point right, thumb up ----------

# fill="none" lines here are drawn in the figure's own colour, so they are the fingers themselves.
OPEN_HAND = (path('M-14 -23 C10 -30 34 -32 52 -27 L54 27 C32 34 8 28 -14 23 Z', 'SKIN')
             + path('M46 -18 L98 -26', stroke='SKIN', width=20) + path('M48 -5 L112 -8', stroke='SKIN', width=20)
             + path('M48 8 L108 10', stroke='SKIN', width=20) + path('M44 19 L92 27', stroke='SKIN', width=18)
             + path('M10 -18 Q30 -38 58 -48', stroke='SKIN', width=20))
OPEN_LINES = CREASE.format(w=4, d='<path d="M50 -13 L96 -17 M52 2 L106 1 M50 15 L98 18 M22 -22 Q40 -28 50 -26 M-2 -6 Q10 0 -2 10"/>'
                           '<path d="M68 -24 q3 5 1 9 M76 -9 q3 5 1 9 M74 6 q3 5 1 9"/>') \
             + path('M92 -31 q9 1 10 6 M106 -13 q9 1 9 6 M102 5 q9 1 9 6', stroke='#ffffff', width=4, more='stroke-opacity="0.7"')
FIST = (path('M-14 -24 C4 -34 34 -38 54 -32 C70 -30 74 -20 70 -14 C78 -8 78 2 71 5 C77 12 74 22 66 23 C66 34 54 37 46 34 C24 38 4 32 -14 24 Z', 'SKIN')
        + path('M14 -26 Q36 -44 56 -30', stroke='SKIN', width=20))
FIST_LINES = CREASE.format(w=4.5, d='<path d="M70 -14 Q52 -12 40 -14 M71 5 Q54 6 40 4 M66 23 Q52 22 40 20 M40 -14 Q32 4 40 26"/>'
                           '<path d="M16 -14 Q36 -26 48 -14 Q54 -8 46 -6 Q32 -10 24 0"/>')


# ---------- shoes: the heel is at 0 0, the toe points right, the sole runs along y = 0 ----------

LOW = 'M8 -24 C4 -48 2 -72 10 -94 C14 -100 22 -98 28 -92 C40 -84 54 -84 64 -94 L74 -112 C78 -118 88 -117 94 -110 C104 -94 118 -82 138 -74 C162 -68 186 -62 198 -48 C208 -40 210 -30 210 -22 Z'
LOW_SOLE = 'M4 -30 C60 -24 150 -24 208 -34 C214 -28 216 -12 212 -4 C206 1 196 0 186 0 H14 C2 0 0 -8 0 -16 Z'
MID = 'M8 -24 C2 -56 10 -86 6 -126 C4 -142 14 -146 26 -142 L54 -148 C60 -160 76 -164 84 -154 C92 -128 104 -106 122 -90 C138 -76 172 -74 194 -60 C206 -52 210 -38 210 -22 Z'
BOOT = 'M8 -28 C4 -60 10 -90 4 -150 C2 -164 12 -168 24 -166 L72 -168 C84 -168 88 -160 90 -148 C94 -118 100 -100 122 -90 C150 -82 190 -84 206 -58 C214 -46 214 -36 212 -26 Z'
BOOT_SOLE = 'M2 -32 H214 C220 -24 220 -10 214 0 H200 l-4 -6 l-4 6 h-16 l-4 -6 l-4 6 h-16 l-4 -6 l-4 6 H118 L112 -8 H82 L76 0 H62 l-4 -6 l-4 6 H40 l-4 -6 l-4 6 H6 C-2 -8 -2 -24 2 -32 Z'
SHOES = {'low': (LOW, LOW_SOLE), 'mid': (MID, LOW_SOLE), 'retro': (MID, LOW_SOLE), 'boot': (BOOT, BOOT_SOLE)}


def shoe_shape(kind):
    return ''.join(path(d, 'SKIN', 'SKIN', 4) for d in SHOES[kind])


def stitches(d, colour='#00000055'):
    return path(d, stroke=colour, width=2.2, more='stroke-dasharray="5 4"')


def laces(points, colour, width=8):
    return ''.join(path(f'M{x} {y} q{dx / 2} -7 {dx} {dy}', stroke=colour, width=width) for x, y, dx, dy in points)


STRIPE = 'M40 -62 C52 -42 78 -42 104 -54 C116 -60 128 -70 138 -80 C124 -70 104 -62 88 -62 C74 -62 70 -70 72 -80 C56 -76 44 -70 40 -62 Z'


def shoe_low():
    """White leather, red panels with paint running off them."""
    red = '#A60D1C'
    drips = lambda x, y, lens, step: ''.join(path(f'M{x + i * step} {y + i * 0.8} v{n}', stroke=red, width=5.5) + f'<circle cx="{x + i * step}" cy="{y + i * .8 + n}" r="3.6" fill="{red}"/>' for i, n in enumerate(lens))
    return ''.join([
        path(LOW, '#FBFBFA', '#FBFBFA', 8),
        path('M58 -32 L72 -92 C82 -86 96 -84 104 -84 L116 -56 L96 -30 Z', red),
        path('M128 -54 C146 -72 176 -66 196 -50 C204 -42 204 -38 200 -34 C176 -44 150 -50 128 -54 Z', red),
        path('M16 -78 L66 -62 L64 -52 C48 -54 28 -60 16 -70 Z', red),
        drips(18, -70, (14, 6, 20, 9, 24, 8), 9), drips(132, -52, (8, 18, 6, 22, 10, 14, 5), 10),
        path('M62 -52 C72 -42 94 -46 108 -62', stroke='#FFFFFF', width=6),
        path('M106 -84 L122 -58 C118 -46 118 -38 118 -28', stroke='#D5D5D5', width=3),
        path('M30 -92 C42 -84 54 -84 64 -92', stroke='#DADADA', width=7),
        path(LOW_SOLE, '#FFFFFF'),
        path('M4 -27 C60 -21 150 -21 209 -31', stroke='#BDBDBD', width=2.6),
        path('M8 -5 H206', stroke='#DADADA', width=6, more='stroke-dasharray="4 4" stroke-linecap="butt"'),
        path('M6 -14 H26 M62 -14 H82', stroke=red, width=4),
        f'<text x="44" y="-9" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-style="italic" font-size="13" fill="{red}" text-anchor="middle">AIR</text>',
        laces([(82, -104, 22, 6), (92, -94, 22, 6), (104, -84, 22, 6), (116, -76, 20, 5)], '#FFFFFF', 9),
        laces([(82, -100, 22, 6), (92, -90, 22, 6), (104, -80, 22, 6)], '#C9C9C9', 2.2),
        stitches('M14 -66 C40 -54 54 -50 60 -34 M126 -52 L124 -30'),
    ])


def shoe_mid():
    """Black leather, red toe, collar, heel and side stripe, on a white midsole with a red outsole."""
    red, black = '#C2142B', '#16161A'
    return ''.join([
        path(MID, black, black, 8),
        path('M4 -112 C20 -126 52 -120 78 -116 L92 -96 C82 -88 76 -80 72 -72 C56 -74 44 -90 30 -100 C20 -106 12 -104 6 -100 Z', red),
        path('M6 -88 C18 -82 34 -78 40 -58 L38 -24 H8 C4 -46 4 -66 6 -88 Z', red),
        path('M138 -80 C158 -78 184 -72 196 -58 C176 -58 160 -56 150 -48 C142 -60 140 -70 138 -80 Z', red),
        path(STRIPE, red),
        path('M150 -46 C166 -56 190 -56 206 -42', stroke='#3A3A42', width=3),
        path('M122 -62 L128 -28 M40 -58 L104 -44', stroke='#34343C', width=3),
        stitches('M10 -82 C24 -74 32 -66 34 -30 M8 -108 C30 -116 54 -112 76 -108', '#FFFFFF44'),
        path(LOW_SOLE, '#F6F6F4'), path('M2 -10 C2 -2 6 0 14 0 H198 C208 0 212 -4 213 -10 Z', red),
        path('M4 -27 C60 -21 150 -21 209 -31', stroke='#BDBDBD', width=2.6, more='stroke-dasharray="6 3"'),
        laces([(84, -138, 20, 8), (90, -122, 20, 8), (98, -108, 20, 8), (110, -96, 20, 8), (122, -86, 18, 6)], '#050506', 10),
        laces([(84, -141, 20, 8), (90, -125, 20, 8), (98, -111, 20, 8), (110, -99, 20, 8)], '#4A4A54', 2.4),
    ])


def shoe_retro():
    """White leather, grey elephant print at the toe and heel, true-blue collar and midsole."""
    blue, grey = '#1F4FA3', '#A9ABAE'
    cracks = lambda: path('M190 -60 l-8 9 l6 8 l-9 8 M176 -58 l-4 10 l7 6 l-6 10 M162 -54 l3 9 l-7 7 l5 8 M202 -50 l-6 10 l4 7 '
                          'M14 -60 l9 6 l-4 10 l9 6 l-5 9 M30 -56 l-4 9 l8 7 l-3 10 M12 -42 l8 5 l-3 9 M42 -48 l-5 9 l4 8', stroke='#33363A', width=3)
    return ''.join([
        path(MID, '#FAFAF8', '#FAFAF8', 8),
        path('M2 -130 C6 -150 20 -146 30 -144 L58 -150 L62 -134 C42 -126 24 -122 6 -112 Z', blue),
        path('M8 -66 C26 -66 48 -54 52 -26 H8 Z', grey),
        path('M148 -30 C150 -50 164 -62 182 -66 C200 -60 208 -46 210 -26 Z', grey),
        cracks(),
        path('M84 -112 L112 -86 L126 -76 L112 -66 L78 -92 Z', grey),
        path('M90 -100 l8 4 l-2 8 M102 -90 l6 6 l-4 6 M112 -82 l5 6', stroke='#33363A', width=3),
        path(LOW_SOLE, '#F4F4F2'), path('M3 -30 C30 -26 60 -24 96 -24 L84 -10 H2 Z', blue),
        path('M2 -7 H213', stroke='#9FA2A5', width=9, more='stroke-linecap="butt"'),
        path('M4 -28 C60 -22 150 -22 209 -32', stroke='#C9CBCD', width=2.4),
        '<rect x="22" y="-20" width="34" height="9" rx="4" fill="#E9E2B8"/>',
        ''.join(f'<circle cx="{x}" cy="{y}" r="4.4" fill="#C8102E"/>' for x, y in ((76, -124), (80, -110), (106, -70), (118, -62))),
        laces([(80, -136, 22, 9), (88, -118, 22, 9), (98, -104, 22, 9), (110, -92, 20, 8)], '#FFFFFF', 10),
        laces([(80, -132, 22, 9), (88, -114, 22, 9), (98, -100, 22, 9)], '#C4C7CA', 2.4),
        stitches('M54 -30 C52 -60 40 -84 10 -92 M130 -70 C140 -60 146 -50 146 -30'),
    ])


def shoe_boot():
    """Wheat nubuck work boot: dark padded collar, gold eyelets, rope laces, lug sole."""
    wheat, gum = '#D08A3C', '#9C6A3A'
    return ''.join([
        path(BOOT, wheat, wheat, 8),
        path('M8 -90 C30 -78 66 -82 92 -108 C104 -94 130 -86 160 -88 C190 -86 212 -66 212 -26 H8 Z', '#C67E30'),
        path('M2 -148 C2 -170 12 -170 24 -169 H62 V-134 C42 -130 22 -130 4 -134 Z', '#3B2416'),
        path('M8 -150 H58 M8 -142 H60', stroke='#5A3A26', width=3),
        stitches('M8 -88 C30 -76 66 -80 92 -106', '#F3CF94'), stitches('M8 -82 C32 -70 68 -74 96 -100', '#F3CF94'),
        stitches('M34 -80 L30 -34 M66 -132 C68 -110 72 -96 78 -88', '#F3CF94'),
        path(BOOT_SOLE, gum), path('M2 -30 H215', stroke='#E3B777', width=4, more='stroke-dasharray="6 3"'),
        path('M2 -22 H216', stroke='#7F5228', width=3),
        ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#E8C04A"/><circle cx="{x}" cy="{y}" r="2" fill="#5A3A16"/>' for x, y in ((74, -154), (75, -138), (77, -122), (82, -107), (92, -95))),
        laces([(74, -154, 18, 6), (75, -138, 20, 6), (77, -122, 22, 6), (82, -107, 24, 8), (92, -95, 24, 6)], '#F0C040', 6.5),
        path('M76 -156 l14 4 M78 -140 l14 4 M82 -124 l14 4 M88 -108 l14 4', stroke='#6B3E18', width=3),
    ])


PAINT = {'low': shoe_low, 'mid': shoe_mid, 'retro': shoe_retro, 'boot': shoe_boot}


# ---------- the four people ----------

def badge_p(colour):
    return path('M-9 18 V-26 H5 A11 11 0 0 1 5 -4 H-9', stroke=colour, width=9, more='transform="translate(44 -56) rotate(12) scale(0.85)"')


def badge_text(text, colour, edge, x=34, size=32):
    return (f'<text x="{x}" y="-44" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="{size}" fill="{colour}" '
            f'stroke="{edge}" stroke-width="3" paint-order="stroke" text-anchor="middle" transform="rotate(6 {x} -50)">{text}</text>')


def number(text, size, x, y, turn, edge, thick=4):
    return (f'<text x="0" y="0" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="{size}" fill="#fff" stroke="{edge}" '
            f'stroke-width="{thick}" paint-order="stroke" text-anchor="middle" transform="translate({x} {y}) rotate({turn})">{text}</text>')


# Each person: skin, shapes of the body, clothes, and where the head, hands and shoes go (x, y, turn, size).
PEOPLE = {
    'dentist': dict(
        skin='#FFFAF0', head=(205, 462, -52, 1.0),
        cap=dict(back=False, cap='#E81828', brim='#C3121F', badge=badge_p('#fff'), eye='open'),
        hands=[('open', 548, 534, 14, 0.95)], shoes=[('low', 866, 800, -58, 0.84)],
        body='''<path d="M235 500 L300 550" stroke-width="66"/>
    <path d="M310 568 L460 662" stroke-width="136"/>
    <path d="M470 672 L672 600" stroke-width="96"/>
    <path d="M672 600 L826 728" stroke-width="72"/>
    <path d="M335 520 L470 552 L548 534" stroke-width="46"/>''',
        clothes='''<path d="M310 568 L460 662" stroke="#E81828" stroke-width="140"/>
    <path d="M335 520 L405 537" stroke="#E81828" stroke-width="54"/>
    <path d="M400 512 L392 560" stroke="#B30F1C" stroke-width="6"/>
    <path d="M268 506 Q262 560 238 588" stroke="#fff" stroke-width="8"/>
    <path d="M318 548 Q360 588 350 636" stroke="#B30F1C" stroke-width="4" stroke-opacity="0.6"/>
    <text x="0" y="10" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="30" fill="#fff" text-anchor="middle" transform="translate(392 612) rotate(-58)">PHILLY</text>
    <path d="M455 676 L622 618" stroke="#002D72" stroke-width="102"/>
    <path d="M462 700 L630 644" stroke="#fff" stroke-width="8"/>
    <path d="M462 712 L634 656" stroke="#E81828" stroke-width="5"/>
    <path d="M641 570 L660 654" stroke="#001E4E" stroke-width="6"/>
    <path d="M790 686 L838 742" stroke="#fff" stroke-width="80" stroke-linecap="butt"/>
    <path d="M764 716 L812 660 M778 730 L828 672" stroke="#E81828" stroke-width="6"/>'''),
    'aftermath': dict(
        skin='#DAF1CA', head=(478, 478, 58, 1.0),
        cap=dict(back=True, cap='#151518', brim='#0E0E10', badge='', eye='low', line='#ffffff30'),
        hands=[('open', 698, 662, 72, 0.95)], shoes=[('mid', 904, 924, -76, 0.84), ('mid', 612, 918, 0, 0.88)],
        body='''<!-- The backpack, on his back. -->
    <rect x="150" y="590" width="130" height="190" rx="40" fill="#DAF1CA" stroke="none" transform="rotate(-8 215 685)"/>
    <path d="M365 820 Q275 670 360 545" stroke-width="150"/>
    <path d="M375 530 L440 490" stroke-width="66"/>
    <path d="M390 860 L826 872" stroke-width="80"/>
    <path d="M380 835 L610 640" stroke-width="98"/>
    <path d="M610 640 L650 850" stroke-width="76"/>
    <path d="M385 570 Q500 640 612 590 L698 662" stroke-width="48"/>''',
        clothes='''<rect x="150" y="590" width="130" height="190" rx="40" fill="#006BB6" transform="rotate(-8 215 685)"/>
    <path d="M160 712 L280 695" stroke="#ED174C" stroke-width="16"/>
    <path d="M176 606 q36 -16 78 -8" stroke="#00477A" stroke-width="6"/>
    <path d="M172 742 q40 -12 92 -10 v34 q-50 4 -84 10 Z" stroke="#00477A" stroke-width="5"/>
    <text x="0" y="0" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="46" fill="#fff" stroke="#ED174C" stroke-width="3" paint-order="stroke" text-anchor="middle" transform="translate(212 672) rotate(-8)">76</text>
    <path d="M365 820 Q275 670 360 545" stroke="#1B1B1F" stroke-width="154"/>
    <path d="M330 596 Q372 566 410 586" stroke="#006BB6" stroke-width="16"/>
    <path d="M318 640 Q344 720 396 770" stroke="#35353C" stroke-width="4"/>
    <circle cx="372" cy="828" r="72" fill="#6B4226"/>
    <path d="M390 860 L810 872" stroke="#5C381F" stroke-width="84"/>
    <path d="M380 835 L610 640" stroke="#6B4226" stroke-width="102"/>
    <path d="M610 640 L644 822" stroke="#6B4226" stroke-width="80"/>
    <path d="M430 826 L606 676 L640 800" stroke="#4A2C17" stroke-width="4"/>
    <path d="M560 700 q18 16 40 8 M628 720 q-16 10 -30 4" stroke="#4A2C17" stroke-width="5"/>
    <path d="M385 570 Q500 640 612 590 L698 662" stroke="SKIN" stroke-width="48"/>
    <path d="M360 560 Q392 590 420 600" stroke="#1B1B1F" stroke-width="52"/>
    <g stroke="#1D2B3A" stroke-width="4" opacity="0.85">
      <path d="M472 608 q12 -16 24 0 q-12 18 -24 0 Z M484 604 v-10"/>
      <path d="M540 622 l14 -8 l2 14 Z M572 612 q8 10 0 18"/>
      <path d="M648 618 q10 -10 20 0 t20 0 M652 634 l24 4"/>
    </g>'''),
    'refills': dict(
        skin='#DAF1CA', head=(592, 405, 104, 1.0),
        cap=dict(back=False, cap='#006BB6', brim='#ED174C', badge=badge_text('76', '#fff', '#ED174C'), eye='shut'),
        hands=[('open', 652, 478, -70, 0.95)], shoes=[('retro', 580, 922, 0, 0.9)],
        body='''<path d="M375 625 Q300 420 465 365" stroke-width="150"/>
    <path d="M475 365 L550 388" stroke-width="76"/>
    <path d="M385 648 L625 640" stroke-width="102"/>
    <path d="M630 645 L622 840" stroke-width="78"/>
    <path d="M470 415 L596 592 L652 478" stroke-width="46"/>''',
        clothes='''<path d="M375 625 Q300 420 465 365" stroke="#ED174C" stroke-width="154"/>
    <path d="M375 625 Q300 420 465 365" stroke="#006BB6" stroke-width="136"/>
    <path d="M352 560 Q330 450 452 392" stroke="#00528C" stroke-width="5"/>
    <text x="0" y="0" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="66" fill="#fff" stroke="#ED174C" stroke-width="4" paint-order="stroke" text-anchor="middle" transform="translate(364 498) rotate(19)">76</text>
    <path d="M385 648 L580 642" stroke="#006BB6" stroke-width="106"/>
    <path d="M395 692 L584 685" stroke="#ED174C" stroke-width="12"/>
    <path d="M395 680 L584 673" stroke="#fff" stroke-width="5"/>
    <path d="M581 594 L585 690" stroke="#00528C" stroke-width="6"/>
    <path d="M470 415 L596 592 L652 478" stroke="SKIN" stroke-width="46"/>
    <path d="M452 400 L500 458" stroke="#006BB6" stroke-width="54"/>
    <path d="M480 482 L524 448" stroke="#ED174C" stroke-width="8"/>
    <path d="M626 750 L622 850" stroke="#fff" stroke-width="84" stroke-linecap="butt"/>
    <path d="M584 768 H666 M584 782 H666" stroke="#1F4FA3" stroke-width="6"/>'''),
    'athlete': dict(
        skin='#DAF1CA', head=(628, 150, 20, 0.95),
        cap=dict(back=True, cap='#004C54', brim='#00343A', badge='', eye='open', line='#A5ACAF'),
        hands=[('fist', 818, 302, -41, 1.0), ('fist', 320, 454, 117, 1.0)],
        shoes=[('boot', 648, 846, 2, 0.88), ('boot', 118, 676, 98, 0.88)],
        body='''<path d="M600 205 L580 260" stroke-width="62"/>
    <path d="M565 300 L490 500" stroke-width="136"/>
    <path d="M590 285 L705 400 L818 302" stroke-width="50"/>
    <path d="M540 285 L385 330 L320 454" stroke-width="50"/>
    <path d="M485 530 L400 700" stroke-width="96"/>
    <path d="M400 700 L212 716" stroke-width="70"/>
    <path d="M500 530 L715 560" stroke-width="98"/>
    <path d="M715 560 L690 770" stroke-width="72"/>''',
        clothes='''<path d="M565 300 L490 500" stroke="#004C54" stroke-width="140"/>
    <path d="M540 285 L482 302" stroke="#004C54" stroke-width="56"/>
    <path d="M488 270 L476 330" stroke="#A5ACAF" stroke-width="8"/>
    <path d="M545 246 Q590 282 632 270" stroke="#fff" stroke-width="9"/>
    <path d="M500 340 Q520 430 470 500" stroke="#00343A" stroke-width="5"/>
    <text x="0" y="0" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="72" fill="#fff" stroke="#A5ACAF" stroke-width="4" paint-order="stroke" text-anchor="middle" transform="translate(536 428) rotate(21)">20</text>
    <circle cx="492" cy="528" r="62" fill="#3D5F8F"/>
    <path d="M485 530 L400 700 L226 714" stroke="#35537F" stroke-width="102"/>
    <path d="M500 530 L715 560 L693 748" stroke="#3D5F8F" stroke-width="104"/>
    <path d="M520 512 L716 538 L736 572 M470 540 L392 700" stroke="#2E4A72" stroke-width="4"/>
    <path d="M660 530 q14 20 46 22 M690 600 q22 8 40 0 M420 660 q-14 24 -40 18" stroke="#2E4A72" stroke-width="5"/>
    <path d="M430 494 L560 534" stroke="#2A1B12" stroke-width="14"/>
    <path d="M590 285 L705 400 L818 302" stroke="SKIN" stroke-width="50"/>
    <path d="M590 285 L640 335" stroke="#004C54" stroke-width="58"/>
    <path d="M622 358 L664 318" stroke="#A5ACAF" stroke-width="8"/>
    <g stroke="#1D2B3A" stroke-width="4" opacity="0.85">
      <path d="M735 362 l18 -14 l6 20 Z M770 345 q10 -4 14 6 q-4 10 -14 6"/>
      <path d="M362 382 q-12 10 -4 24 q14 4 18 -10 Z M346 428 l10 -16 M336 420 l24 6"/>
    </g>'''),
}


def draw(name, who):
    file = f'src/art/{name}.svg'
    old = io.open(file, encoding='utf8').read()
    defs = re.search(r'<defs>.*?</defs>', old, re.S)[0]
    props = re.search(r'<g id="props".*?(?=\s*<g id="figure")', old, re.S)[0]
    skin, x, y, turn, size = who['skin'], *who['head']
    cap = who['cap']
    hand = lambda kind: (OPEN_HAND, OPEN_LINES) if kind == 'open' else (FIST, FIST_LINES)
    shoe_shapes = ''.join('\n    ' + place(*at, body=shoe_shape(kind)) for kind, *at in who['shoes'])
    shoe_paints = ''.join('\n    ' + place(*at, body=PAINT[kind]()) for kind, *at in who['shoes'])
    hand_shapes = ''.join('\n    ' + place(*at, body=hand(kind)[0]) for kind, *at in who['hands'])
    hand_paints = ''.join('\n    ' + place(*at, body=''.join(hand(kind))) for kind, *at in who['hands'])
    out = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
  <!-- The people are drawn by scripts/draw-people.py. -->
  {defs}
  {props}
  <g id="figure" fill="none" stroke="{skin}" stroke-linecap="round" stroke-linejoin="round">
    {place(x, y, turn, size, head_shape(cap['back']))}
    {who['body']}{shoe_shapes}{hand_shapes}
  </g>
  <g id="paint" mask="url(#body)" fill="none" stroke-linecap="round" stroke-linejoin="round">
    {place(x, y, turn, size, head_paint(**cap))}
    {who['clothes']}{shoe_paints}{hand_paints}
  </g>
</svg>
'''.replace('"SKIN"', f'"{skin}"')
    io.open(file, 'w', encoding='utf8', newline='\n').write(out)


for name, who in PEOPLE.items():
    draw(name, who)
