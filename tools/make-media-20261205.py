"""2026-12-05 교체분의 웹용 영상과 썸네일을 만든다. 원본은 모두 ../포트폴리오.
쓰는 법(사이트 루트에서): python tools/make-media-20261205.py   (ffmpeg, Pillow 필요)
  destrudo           ← デストルドーの使者.mp4(실루엣판) → 1280x720 + AAC, 썸네일은 제목 화면(44.5초)
  destrudo-preview   ← 데사자-포트폴리오판-프리뷰-라이터.mp4 그대로 복사
  rain-city          ← cutin-01~04 네 편을 2x2로 엮음(오프닝·미들 / 클라이막스·엔딩) → 1280x720
  mansion            ← Mansion-성공.gif(480x270) → 960x540
  ningen             ← 人間失覚殺人癖.mp4(성공) → 960x540
  crosscheck-success ← Cross-Validation Investigation.mp4(성공) → 1280x720 30fps
  lemon-success      ← success-transparent.gif(투명) → 대성공 영상 첫 프레임에서 만든 종이 바탕 위 1276x962
"""
import shutil, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageFilter

SITE = Path(__file__).resolve().parents[1]
SRC = SITE.parent / '포트폴리오'
A = SITE / 'dist/assets'
X264 = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']


def run(*a):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)


def thumb(src, at, slug, vf='null'):
    run('-ss', at, '-i', src, '-frames:v', 1, '-vf', vf, '-q:v', 3, A / f'{slug}.jpg')


def destrudo():
    src = SRC / 'デストルドーの使者.mp4'
    run('-i', src, '-vf', 'scale=1280:720:flags=lanczos', *X264, '-c:a', 'aac', '-b:a', '128k', A / 'destrudo.mp4')
    thumb(src, 44.5, 'destrudo', 'scale=1280:720:flags=lanczos')
    shutil.copyfile(SRC / '데사자-포트폴리오판-프리뷰-라이터.mp4', A / 'destrudo-preview.mp4')


def rain_city():
    ins = []
    for n in ('01-opening', '02-middle', '03-climax', '04-ending'):
        ins += ['-i', SRC / f'cutin-{n}.mp4']
    grid = ';'.join(f'[{i}:v]scale=640:360:flags=lanczos[v{i}]' for i in range(4))
    grid += ';[v0][v1][v2][v3]xstack=inputs=4:layout=0_0|w0_0|0_h0|w0_h0[v]'
    run(*ins, '-filter_complex', grid, '-map', '[v]', *X264, '-an', A / 'rain-city.mp4')
    thumb(A / 'rain-city.mp4', 5.5, 'rain-city')
    # 카드 비율(1.45)에 맞춰 위아래를 검게 채운 카드 전용 썸네일
    run('-i', A / 'rain-city.jpg', '-vf', 'pad=1280:884:0:(oh-ih)/2:black', '-q:v', 3, A / 'rain-city-thumb.jpg')
    # 컷인 컬렉션 카드의 미리보기(카드는 목록 첫 항목을 쓴다)
    run('-i', A / 'rain-city.mp4', '-vf', 'scale=640:360:flags=lanczos,pad=640:442:0:(oh-ih)/2:black', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27',
        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', A / 'rain-city-preview.mp4')


def mansion():
    src = SRC / 'Mansion-성공.gif'
    run('-i', src, '-vf', 'scale=960:540:flags=lanczos', *X264, '-an', A / 'mansion.mp4')
    thumb(A / 'mansion.mp4', 5.0, 'mansion')


def ningen():
    src = SRC / '人間失覚殺人癖.mp4'
    run('-i', src, *X264, '-an', A / 'ningen.mp4')
    thumb(src, 5.0, 'ningen')


def crosscheck():
    src = SRC / 'Cross-Validation Investigation.mp4'
    run('-i', src, '-vf', 'fps=30,scale=1280:720:flags=lanczos', *X264, '-an', A / 'crosscheck-success.mp4')
    thumb(src, 5.5, 'crosscheck-success', 'scale=1280:720:flags=lanczos')


def lemon():
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        run('-i', SRC / 'CRITICAL - Critical Success.mp4', '-frames:v', 1, tmp / 'f0.png')
        bg = Image.open(tmp / 'f0.png').convert('RGB')
        # 첫 프레임 가운데의 검은 판을 위쪽 빈 종이로 덮어 바탕만 남긴다.
        box = (500, 520, 1300, 930)
        patch = bg.crop((box[0], 100, box[2], 100 + box[3] - box[1]))
        mask = Image.new('L', patch.size, 0)
        mask.paste(255, (20, 20, patch.width - 20, patch.height - 20))
        bg.paste(patch, box[:2], mask.filter(ImageFilter.GaussianBlur(8)))
        bg.save(tmp / 'bg.png')
        run('-loop', 1, '-i', tmp / 'bg.png', '-i', SRC / 'success-transparent.gif',
            '-filter_complex', '[0:v][1:v]overlay=0:0:shortest=1,crop=1796:1350:0:0,scale=1276:962:flags=lanczos',
            '-r', 24, *X264, '-an', A / 'lemon-success.mp4')
    thumb(A / 'lemon-success.mp4', 5.0, 'lemon-success')


if __name__ == '__main__':
    made = []
    for f in (destrudo, rain_city, mansion, ningen, crosscheck, lemon):
        f()
    for f in sorted(A.glob('*')):
        if f.stem.split('-preview')[0] in ('destrudo', 'rain-city', 'mansion', 'ningen', 'crosscheck-success', 'lemon-success'):
            print(f.name, f.stat().st_size)
