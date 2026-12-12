"""Angles and opposite-angle checks for standard circle theorems."""
import math
import re
import sys

NUMBER = re.compile(r'[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?')
FIXED = {'semicircle','tangentRadius'}
SINGLE = {'centre','inscribed','cyclic','tangentChord','sameSegment'}


def need(valid):
    if not valid:
        raise ValueError('INVALID_INPUT')


def angle(value):
    return 0 < value < 180


def calculate(mode, v):
    need(all(map(math.isfinite,v)))
    if mode in FIXED:
        need(not v)
        return [90]
    if mode in SINGLE:
        need(len(v)==1)
        x=v[0]
        if mode=='inscribed':
            need(0 < x < 360)
            return [x/2]
        need(angle(x))
        return [2*x if mode=='centre' else 180-x if mode=='cyclic' else x]
    if mode=='triangle':
        need(len(v)==2 and all(map(angle,v)))
        a,b=v
        if a+b>=180:
            raise ValueError('NO_TRIANGLE')
        return [180-a-b]
    if mode=='check':
        need(len(v)==4 and all(map(angle,v)))
        a,b,c,d=v
        cyclic=abs(a+c-180)<1e-9 and abs(b+d-180)<1e-9
        return [sum(v),a+c,b+d,int(cyclic),180-a,180-b]
    raise ValueError('UNKNOWN_MODE')


def run_line(line):
    mode,*tokens=line.split()
    try:
        need(all(map(NUMBER.fullmatch,tokens)))
        print('OK',*(format(v,'.15g') for v in calculate(mode,list(map(float,tokens)))))
    except ValueError as error:
        print('ERROR',error)


if __name__=='__main__':
    for row in ([' '.join(sys.argv[1:])] if len(sys.argv)>1 else sys.stdin):
        if row.strip(): run_line(row)
