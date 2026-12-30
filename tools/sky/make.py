# 画各个场景的天空和远山，存到 vendor/sky/：<场景>.webp（电脑）、<场景>-s.webp（手机）、<场景>-p.webp（远山，带透明）
# 用法：python3 tools/sky/make.py [sky|far] 场景…    要 gcc、numpy、pillow；一处的天空约一分钟
import sys, os, random, subprocess, tempfile
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get('SKY_OUT') or os.path.join(HERE, '..', '..', 'vendor', 'sky'); TMP = os.environ.get('SKY_TMP') or tempfile.mkdtemp()

def ring(seed, h=(8, 16), w=(28, 46), far=(.25, .45), a=(75, 285), step=(24, 38), by=(2.5, 5)):
    """背后和两侧随手摆一圈云，大小错落"""
    r = random.Random(seed); l = []; x = a[0]
    while x < a[1]: l.append((x if x <= 180 else x - 360, r.uniform(*by), r.uniform(*w), r.uniform(*h) * r.choice((.7, 1, 1, 1.25)), r.uniform(*far), seed * 50 + len(l) + 100)); x += r.uniform(*step)
    return l

# base / cool：靠近太阳、远离太阳两套渐变（仰角:颜色）；pal：云的暗面、云底、天光、受光、最亮；cu：方位、云底、宽、高、多远、种子
SKY = {
 'winter': ("""base -8:3f9ca6 0:52b2b0 4:348c9c 10:1b5a80 20:0e3560 34:081f48 56:050d2a\ncool -8:27687f 0:317c8e 6:1b5474 16:0e335e 30:081e46 56:040b26\nsun -14 4 60\nglow 7fe0cc .26 9 d0fff0 0\nstars 1.7 9\nmw .95 .10 14 32\nmwcol 74b4ff c4e4ff 58d0c4
pal 153c68 2a7488 285a86 54b8b4 aaf0dc\nrim c0fff0 .35\nlk .5\nhaze 78d2cc .4 3.0""", [(-84, 3, 42, 11, .45, 1), (64, 3, 44, 12, .4, 4)], [(-46, 11, 50, 5, .25, 1), (26, 8, 46, 4.5, .3, 2), (100, 14, 60, 6, .3, 3), (-120, 12, 60, 6, .3, 4), (178, 18, 50, 5, .35, 5)]),
 'yuandan': ("""base -8:ffd9a0 0:ffe6a8 4:ffc886 9:ffa585 16:f096a4 25:a79ad0 36:5c8cc8 56:2a5ca4
cool -8:f0b4a8 0:f8c4ac 6:e8a4b0 13:b49ac8 24:6c92cc 40:3c74b8 56:245494
sun 14 6 44\nglow ffe08a .62 10 fffbe0 .9\ndisc 2.9 fffdf0\ncirrus .8 ffbe9e c4b4e8 fff2e0
pal 7666b0 c87ea2 b08cc6 ff9a72 ffe8bc\nback f2a0ac ffdcd4\nrim ffe6b0 .6""", [(-74, 4, 44, 12, .4, 1), (-30, 3, 34, 7, .4, 2), (34, 3, 30, 7, .35, 3), (-52, 3.5, 40, 22, .10, 5), (60, 3, 44, 18, .10, 6), (-22, 2, 20, 5, .2, 9), (36, 2, 22, 9, .10, 8), ] + ring(3, (10, 20), far=(.12, .35)), [(-30, 23, 46, 6.5, .1, 1), (44, 26, 50, 6, .15, 2), (4, 16, 40, 4.5, .12, 3), (-86, 27, 50, 7, .2, 4)]),
 'chunjie': ("""base -8:6a5a98 0:90709f 5:5c5ca6 12:314a9c 24:1a3382 40:0e1f5e 56:0a174a
cool -8:46589c 0:566cae 7:3656a0 18:1d3c88 36:0f2564 56:081646
sun 8 -2 55\nglow ff9a60 .34 13 ffd0a0 0\nstars 1.6 8\nmw .8 .10 14 32
pal 27316e 6c4a84 3a4a92 8a6aac f0b4a4\nback 4a60a8 8ea0dc\nrim ffd0b0 .5\nlk .62""", [(-86, 3, 56, 19, .4, 18), (-62, 3, 40, 11, .2, 11), (50, 3, 48, 11, .35, 13), (74, 3, 40, 17, .3, 14), (-150, 3, 60, 16, .4, 17)], [(-26, 24, 46, 6, .25, 1), (34, 27, 50, 6.5, .2, 2), (84, 20, 46, 6, .3, 3), (-92, 26, 56, 7, .25, 4), (150, 24, 60, 7, .25, 5), (-170, 16, 50, 6, .3, 6)]),
 'yuanxiao': ("""base -8:1c4a5c 0:34787c 4:266676 10:184d6c 22:0f3156 40:091e3e 56:061129
cool -8:143a4e 0:215a68 6:174862 18:0d2e4e 40:081c38 56:051126
sun -15 23 70\nglow ffe0a0 .42 9 ffeec4 .35\nmoon 4.0 fff0cc\nstars 1.1 10\nmw .35 .10 14 32
pal 11344e 1b4a5a 2a5c74 6a9a9a f4dfae\nback 4c7c8c a8c8c0\nrim ffeab4 .9\nlk .5""", [(-88, 3, 56, 17, .4, 31), (-64, 3, 40, 9, .2, 34), (66, 3, 60, 14, .4, 33), (92, 3, 44, 18, .25, 38), (-160, 3, 60, 15, .4, 39), (176, 3, 40, 9, .25, 35)], [(-34, 18, 46, 6.5, .08, 1), (6, 15, 46, 6, .1, 2), (-8, 29, 40, 5, .15, 3), (44, 26, 50, 6, .25, 4), (-74, 28, 46, 6, .25, 5), (100, 24, 56, 7, .3, 6), (170, 20, 60, 7, .3, 7), (-120, 24, 50, 6, .3, 8)]),
 'qingming': ("""base -8:f4f8e4 0:f2f8e6 6:d6efe6 14:a4dcde 26:70c4da 42:3e9cc8 56:2c84b4
cool -8:eef6e6 0:ecf6e8 6:ccebe4 14:98d6da 26:64bcd4 42:3896c4 56:2880b0
sun 0 5 80\nglow ffffff 0 9 ffffff 0\ncirrus .55 ffffff e6f5f6 ffffff
pal 84acc0 aec8c8 c0dde6 f2faf4 ffffff\nlight .48 .74 -.42\nrim ffffff .3\nsoft .5\nrainbow .46 -17 -13 40\nhaze f2f8e8 .5 3.6""", [(-78, 3, 46, 14, .35, 81), (-44, 2.5, 34, 7, .45, 82), (12, 2.5, 36, 6, .5, 83), (50, 3, 46, 19, .15, 84), (82, 3, 38, 15, .3, 85), ] + ring(9, (9, 20), far=(.15, .4))),
 'duanwu': ("""base -8:d8f8ec 0:d6f7f1 6:9ce6e4 16:4cc0de 30:1e90cd 44:126cb0 56:0d589c
cool -8:ccf2ea 0:caf2ee 6:8cdee0 16:42b6d8 30:1a88c6 44:1068aa 56:0c5496
sun 0 5 80\nglow ffffff 0 9 ffffff 0\ncirrus .35 f4fffc c4eef8 ffffff
pal 6eaccc a0d0d6 aadcea f2fcfa ffffff\nlight -.55 .72 -.42\nrim ffffff .3\nhaze d8f8f0 .5 3.4""", [(-76, 3, 44, 12, .35, 91), (6, 2.5, 34, 7, .45, 92), (-44, 2, 50, 27, .06, 93), (40, 2, 44, 20, .1, 94), (74, 2.5, 34, 13, .25, 95)] + ring(10, (12, 24), far=(.08, .35))),
 'qixi': ("""base -8:9cd4f8 0:bce8fc 3:94bcf8 8:7686ee 16:504ed0 28:2d2b9c 42:191768 56:0b0b42
cool -8:6c94e4 0:88b0f2 6:6276e2 14:4446be 28:272890 42:15165e 56:090a3a
sun -10 -2 60\nglow d0f0ff .5 11 ffffff .3\nstars 2.1 6\nmw 2.5 .0 -2 7\nmwax .527 .823 .211 1.35\nmwcol 9cb4ff ffccf2 ff86dc\ncirrus .16 b0b8fa 8c90ee ffe8ff
pal 4542b8 7a68da 7a76e2 d6a0ee ffe6f6\nback a694f2 e6deff\nrim fff0ff .6\nhaze b4e2fc .5 3.0""", [(-74, .5, 40, 8, .2, 601), (-44, 0, 34, 5, .35, 602), (-14, 0, 30, 3.5, .5, 603), (20, 0, 34, 5, .4, 604), (50, 0, 40, 8, .25, 605), (78, .5, 30, 11, .15, 606)] + ring(11, (5, 12), far=(.15, .4), by=(0, 1), step=(20, 30))),
 'zhongqiu': ("""base -8:7c9cb6 0:93b0c0 6:5e88aa 15:33608e 28:1a406c 42:0e274c 56:081834
cool -8:2f5686 0:426c96 8:2b5384 20:173866 42:0b2249 56:06112d
sun -15 17 58\nglow ffe4a8 .62 13 fff0c8 .4\nmoon 7.2 ffe8b4\nstars .8 12\nmw .22 .10 16 34\ncirrus .34 c8c4b0 6e90be fff2d4
pal 214670 4a6e8e 3a628c a8a88e ffedbe\nback 4a6e96 90acc6\nrim fff2c8 1\nlk .58""", [(-90, 2, 60, 18, .4, 701), (-66, 2, 44, 10, .18, 704), (62, 2, 60, 13, .35, 703), (88, 2, 48, 20, .2, 707), (-158, 2, 64, 15, .4, 708), (178, 2, 44, 10, .25, 709)], [(-36, 12, 48, 6, .08, 1), (8, 9, 46, 5.5, .1, 2), (-4, 27, 48, 6, .12, 3), (-52, 27, 44, 6, .2, 4), (40, 25, 50, 6, .25, 5), (96, 22, 56, 7, .3, 6), (166, 24, 60, 7, .3, 7), (-108, 22, 54, 6, .3, 8)]),
 'guoqing': ("""base -8:fff4dc 0:faf3e2 6:cceaf5 16:70c0f2 30:2e8ce2 44:1864c2 56:0f50aa
cool -8:f6eedc 0:f0f0e6 6:bee4f4 16:62b8f0 30:2884dc 44:145ebc 56:0e4ca6
sun 0 5 80\nglow ffffff 0 9 ffffff 0\ncirrus .75 ffffff e8f4fd ffffff
pal 86acd8 bccadc bcdaf2 fafcfc ffffff\nlight -.52 .74 -.42\nrim ffffff .3\nhaze faf2e2 .5 3.4""", [(-62, 9, 38, 11, .12, 51), (-22, 13, 26, 5, .2, 52), (30, 10, 34, 9, .12, 53), (70, 9, 36, 12, .12, 54)] + ring(13, (7, 13), far=(.1, .25), by=(8, 14))),
 'chongyang': ("""base -8:ffdc94 0:fff0bc 6:ffdc9c 13:f8c094 22:d4b8b0 34:80acbc 46:40809c 56:286888
cool -8:e8c49c 0:f6dcb6 8:dec8b4 18:a0bcc0 32:609cac 46:30708c 56:205e7a
sun -16 9 50\nglow fff0a8 .7 12 fffbe0 .9\ndisc 3.2 fffef2\ncirrus .62 ffdcac bcd4d2 fffaea
pal 9c8a9a e0ae90 c8b6b0 ffc680 fff4cc\nback f2d2b2 fff2dc\nrim fff6d0 .7""", [(-72, -3, 40, 9, .3, 1101), (-44, -4, 36, 8, .3, 1102), (12, -4, 38, 7, .35, 1103), (42, -3, 40, 10, .25, 1104), (74, -3, 36, 12, .2, 1105)] + ring(14, (8, 14), far=(.15, .35), by=(-4, -2), step=(20, 28))),
 'dongzhi': ("""base -8:bcaede 0:d2bae2 4:a0a8e6 10:6688d8 20:3a62c0 34:24459c 56:13286c
cool -8:5c7ccc 0:7898dc 7:4e72cc 18:2e55b4 32:1e3d90 56:0e2262
sun -14 -1 55\nglow ffc8b0 .4 13 ffe8d8 .2\nstars .8 14\nmw .25 .10 16 34\ncirrus .32 b8b8ec 7c9ae6 ffe8ec
pal 3a58ae 7c7ac2 6a8ad4 c6a8dc ffe0d2\nback 8aa2e4 d0dcfa\nrim ffe8e0 .5""", [(-70, 4, 42, 10, .3, 901), (-34, 3, 34, 6, .4, 902), (26, 3, 38, 7, .4, 903), (62, 4, 44, 14, .2, 904), (-150, 4, 50, 15, .3, 906), (118, 4, 46, 12, .32, 907)], [(-14, 24, 50, 6.5, .2, 1), (44, 27, 50, 6, .25, 2), (-84, 26, 50, 6.5, .25, 3), (160, 22, 60, 7, .3, 4), (96, 24, 46, 6, .3, 5)]),
 'spring': ("""base -8:fff2f0 0:fdf3f5 6:daeefb 16:94d3f9 30:52acee 44:3084d8 56:226cc2
cool -8:f8ecf2 0:f6eff7 6:d0eafa 16:88cdf7 30:4aa6ea 44:2c80d4 56:2068be
sun 0 5 80\nglow ffffff 0 9 ffffff 0\ncirrus .6 ffffff f0f5fe ffffff
pal a2b4e4 d2c6e4 ccdaf6 fff6f8 ffffff\nlight .52 .72 -.42\nrim ffffff .3\nsoft .3\nhaze fff2f4 .5 3.4""", [(-78, 3, 40, 12, .35, 500), (-22, 2.5, 36, 8, .35, 502), (18, 2.5, 34, 7, .4, 503), (-54, 2.5, 46, 21, .08, 501), (56, 2.5, 48, 19, .08, 504)] + ring(16, (10, 20), far=(.1, .3))),
 'summer': ("""base -8:c8f0fa 0:cef3fc 5:8edcf9 14:3eb4f5 28:188ae7 42:0c66c8 56:0854b2
cool -8:bcecf9 0:c0eefb 5:80d6f8 14:36aef3 28:1484e2 42:0a60c2 56:064eac
sun 0 5 80\nglow ffffff 0 9 ffffff 0\ncirrus .35 ffffff ecf9ff ffffff
pal 64a8e2 9cd0ee 9cd4f4 f8fdff ffffff\nlight -.62 .64 -.42\nrim ffffff .3\nhaze d0f2fb .5 3.0""", [(-78, 1, 40, 13, .15, 611), (6, .5, 28, 5, .25, 617), (76, .5, 38, 20, .1, 616), (-34, .4, 56, 28, .03, 612), (-54, .4, 36, 14, .05, 613), (40, .4, 48, 17, .06, 614), (22, .4, 26, 8, .1, 615)] + ring(17, (10, 22), far=(.05, .25), by=(.4, 2))),
 'autumn': ("""base -8:ffe2ae 0:ffecbc 6:fff0cc 14:f6e6ca 24:c0d8d0 36:78b2c0 48:4894ac 56:3884a4
cool -8:f0c090 0:f8d6a8 8:f0deba 18:c4d8c8 30:7cb4bc 44:4c94a8 56:36809c
sun 15 16 60\nglow fffadc .8 13 ffffff .6\ncirrus .6 fff0d2 e8eee0 fffcf0
pal a69aa6 d8b498 c8c4b6 ffdca4 fffae4\nback f0d8b8 fff6e4\nrim fff4d4 .6\nsoft .3""", [(-66, 5, 44, 13, .25, 1201), (-30, 4, 34, 7, .4, 1202), (44, 4, 40, 9, .35, 1203), (72, 5, 40, 15, .2, 1204)] + ring(18, (8, 16), far=(.2, .4)), [(-20, 25, 50, 6.5, .2, 1), (50, 27, 46, 6, .25, 2), (-90, 26, 50, 7, .25, 3)]),
}
# 远山：形状（type、near 多近开始有山、top 多高、front 正前方让出多宽）和颜色（亮面、暗面成对）；haze：近太阳、远离太阳两边的低处雾色和高处天光
FAR = {
 'winter': """type alps\nseed 1\nfront -.24 .55 1.15 .5\nsun -14 46\nlight .50 .52 .46\nsnow d4f4f0 90ccdc 4482b6 2c5892\nrock 5a88a0 244472 487694 1d3862\ntree 34707a 143650
haze 86dccf 3f92aa 66c0c4 2d6f96\nfog 20 1.5 .62 .34 6\nlake 3c8cb0 2a6c9c 92e0de 1f5488 d4fff2\nlamp 90""",
 'chunjie': """type alps\nseed 2\nfront 0 .4 .9 .7\nsun 8 40\nlight -.50 .56 .42\nsnow b4c2f6 8492e2 4e60bc 37489f\nrock 626cb0 2e3a84 525ca0 263276\ntree 3a56a2 1e2e70
haze a884b4 5e72ba 846fb0 465aaa\nfog 20 1.5 .62 .34 6\nlake 5a64b4 40509c 9c94d4 323f88 ffd0a0\nlamp 900""",
 'dongzhi': """type alps\nseed 3\nnear 5\ntop .72\nfront -.24 .5 1.0 .6\nsun -14 42\nlight .50 .60 .40\nsnow d4defe acb6f0 6c88da 506cc8\nrock 7e8ecc 465eb0 6e7ec0 3a56a0\ntree 4a6eba 2e4c94
haze d8c0e6 7e9ade b4a8e6 6484d6\nfog 19 1.5 .66 .34 6\nlamp 700""",
 'yuanxiao': """type green\nseed 5\nnear 5\ntop .42\nfront -.2 .5 1.0 .6\nsun -15 50\nlight -.40 .60 -.30\nrock 3a6c74 15384c 2e5c68 112f42\ntree 2c6068 0f2e42\ntree 367074 143648\nsize .016\nmist .5 .20 .05 4a9890\ngrass 3a7074 163a4a
haze 3e8884 215a6c 30747a 1b4c62\nfog 15 1.4 .7 .3 5\nlamp 620""",
 'qingming': """type green\nseed 4\nnear 3.4\ntop 1.05\nfront -.1 .5 1.1 .62\nsun 16 60\nlight .42 .66 .40\nsize .016\nmist .85 .50 .09 fbfdf4\nrock c4ccb8 70908f aebcaa 608084\ntree 86c068 32785e\ntree a8d07c 4f9070\ntree 70b070 32705f\ntree bcd88c 60a078\ngrass c6e08e 6cac7c
haze f4f9e8 e8f5ea d4eee6 bee6e4\nfog 19 1.4 .74 .36 6""",
 'duanwu': """type karst\nseed 1\nnear 3.2\ntop .97\nfront .05 .30 .85 .72\nsun 0 60\nlight -.50 .62 .46\nsize .021\nmist .75 .34 .07 effcf8\nrock eef0e0 90acac c8d0c0 709498\ntree 88cc7c 2f8070\ntree 70bc74 277468\ntree a4d884 409074\ngrass a0d480 408c6c\nopen
haze daf9f0 cef5ee aeeae2 98e0de\nfog 13 1.35 .80 .30 4""",
 'zhongqiu': """type green\nseed 6\nnear 4.2\ntop .72\nfront -.24 .5 1.1 .5\nsun -15 44\nlight -.34 .52 -.56\nrock 7c9cb0 2a4c74 688ca4 234268\ntree 48789a 173a62\ntree 5888a2 20446c\nsize .016\nmist .5 .30 .06 a8c4d4\ngrass 6894a8 2a4e76
haze a6bec8 527aa2 7296b4 3e6696\nfog 15 1.4 .74 .34 5\nlake 4c78a0 2c5480 a8bcc0 1c3c68 fff2cc\nlamp 520""",
 'guoqing': """type ridge\nseed 7\nnear 3.6\ntop .62\nfront .1 .4 1.0 .8\nsun 0 60\nlight -.58 .58 .46\nsize .016\nmist .4 .30 .07 fff8ea\ncone 0\nrock e0ceb8 90889c c8b2a0 786f8c\ntree 7ca658 2f6656\ntree 98b45c 42705a\ntree dcb84c 94763e\ntree dc8c3c 94593e\ntree d05c3c 8a3c46\ngrass ccbc80 80846c\nwall fff4de a89cb4
haze fbf2e0 eaf0f2 c8dff0 b4d4f0\nfog 24 1.5 .50 .26 7""",
 'chongyang': """type huang\nseed 3\nnear 3.2\ntop 1.15\neye 1.05\nfront -.28 .35 .95 .62\nsun -16 40\nlight -.62 .42 -.36\nsize .026\nrock f0d4b0 908090 d4ac8c 746380\ntree 82986c 32585c\ntree 98a470 40605e\ntree cc904e 705852\ngrass b4ac7c 64706c\nclouds .62 fff4d2 f6d2ae b4a0b2
haze ffeab6 f2dabc fad09c bcc8c0\nfog 17 1.5 0 .3 5""",
 'spring': """type green\nseed 8\nnear 4\ntop .80\nfront 0 .5 1.1 .6\nsun 0 60\nlight .50 .62 .52\nsize .017\nmist .5 .32 .07 fffafc\nrock dcdcd4 9cacc0 c8ccc4 8c9cb4\ntree a4d47c 509874\ntree bce088 60a87c\ntree 88c480 408874\ntree fbccda c08cb0\ngrass cceb90 78bc88
haze fff5f7 f0f5fb d8eefb c4e4f9\nfog 15 1.4 .80 .36 5""",
 'summer': """type green\nseed 9\nnear 3.6\ntop .82\nfront -.15 1.15 1.65 0\nsun 0 60\nlight -.62 .58 .44\nsize .017\nrock dce8d8 7ca4b8 c0d4c8 6c94ac\ntree 80d070 218078\ntree 98dc78 30907c\ntree 60bc6c 1c7070\ngrass acec80 4cac80\nopen
haze d2f5fb c6effa a6e1f6 96dbf6\nfog 16 1.4 .66 .28 5""",
 'autumn': """type green\nseed 10\nnear 3.4\ntop 1.0\nfront .22 .5 1.1 .6\nsun 15 44\nlight .42 .60 -.42\nsize .017\nmist .5 .34 .07 fff4d8\nrock ecd8b4 a08c90 d4bc9c 8c7c88\ntree a4b464 507c64\ntree fccc5c b48054\ntree f4a44c a45c54\ntree ec7844 984c50\ntree d8543c 883c50\ngrass f4d07c ac8c5c
haze fff2cc fadeb6 fae0b0 d8dcc8\nfog 15 1.4 .74 .34 5""",
}
# 远处的城市（city.c）：格式和远山一样
CITY = {
 'yuandan': """seed 4\neye 62\nsun 22 13\nlit ffe8c4 a8a2dc a08cb0\nfog 2300 50\ntall 2 800 2700 230\ntall 26 620 2300 270\ntall -38 600 2600 170\ntall 70 700 2400 180\ntall 118 600 1900 170\ntall 163 800 1700 210\ntall -142 700 2100 190\ntall -96 600 2300 160\ncalm 180 1
walls 12 f4e0cc ecc8b0 e0b8a4 c8907c d8a890 f0d4c0 b8bcd4 e8dce0 a8b0cc c89c98 f4e8dc d0a0a0\nroofs 6 d8b8b0 c07868 b8a4b4 a86c64 cbb0a8 98a0a8\nglass a8c0ec 7c84b8\nlamp ffd890 .08""",
}
exe = {}
def tool(n):
    if n not in exe:
        exe[n] = os.path.join(TMP, n); src = os.path.join(HERE, n + '.c')
        if not os.path.exists(exe[n]) or os.path.getmtime(exe[n]) < max(os.path.getmtime(src), os.path.getmtime(os.path.join(HERE, 'noise.h'))): subprocess.check_call(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', os.path.join(HERE, n + '.c'), '-lm', '-o', exe[n]])
    return exe[n]
def run(n, name, txt, shape):
    f = os.path.join(TMP, f'{n}-{name}.txt'); open(f, 'w').write(txt); raw = subprocess.run([tool(n), f], stdout=subprocess.PIPE, check=True).stdout; return np.frombuffer(raw, np.uint8).reshape(shape)
def paint_sky(name):
    t, cu, *st = SKY[name]; im = Image.fromarray(run('ring', name, t + '\n' + '\n'.join(['st %g %g %g %g %g %d' % c for c in (st[0] if st else [])] + ['cu %g %g %g %g %g %d' % c for c in sorted(cu, key=lambda c: -c[4])]), (1540, 8192, 3)))
    im.save(f'{OUT}/{name}.webp', quality=90, method=6); im.resize((6144, 1155), 3).save(f'{OUT}/{name}-s.webp', quality=88, method=6); print(name, os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB', flush=True)
def paint_far(name):
    p = (run('city', name, CITY[name], (768, 8192, 4)) if name in CITY else run('range', name, FAR[name], (768, 8192, 4))).copy()
    if name in CITY: al = p[..., 3] > 0; top = np.where(al.any(0), al.argmax(0), 766); edge = p[np.minimum(top + 1, 767), np.arange(8192), :3]; [p.__setitem__((y, y < top + 1, slice(0, 3)), edge[y < top + 1]) for y in range(768)]; Image.fromarray(p, 'RGBA').save(f'{OUT}/{name}-p.webp', quality=84, alpha_quality=92, method=5, exact=True); return print(name, '远处的城市', os.path.getsize(f'{OUT}/{name}-p.webp') // 1024, 'KB', flush=True)
    al = p[..., 3] > 200; top = np.where(al.any(0), al.argmax(0), 766); edge = p[np.minimum(top + 1, 767), np.arange(8192), :3]; low = 767 - al[::-1].argmax(0); foot = p[np.clip(low - 1, 0, 767), np.arange(8192), :3]     # 透明的地方填上旁边的颜色，山脊和水边才没有黑边
    for y in range(768): u = y < top + 1; p[y, u, :3] = edge[u]; d = (y > low) & al.any(0); p[y, d, :3] = foot[d]
    Image.fromarray(p, 'RGBA').save(f'{OUT}/{name}-p.webp', quality=82, alpha_quality=90, method=5, exact=True); print(name, '远山', os.path.getsize(f'{OUT}/{name}-p.webp') // 1024, 'KB', flush=True)
if __name__ == '__main__':
    kind, names = sys.argv[1], sys.argv[2:]
    for n in names or (SKY if kind == 'sky' else FAR): (paint_sky if kind == 'sky' else paint_far)(n)
