import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Path,
  Rect,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';
import { Colors } from '../../../constants/theme';

interface Props {
  width?: number;
  height?: number;
}

export default function WelcomeIllustration({ width = 300, height = 260 }: Props) {
  return (
    <Svg width={width} height={height} viewBox="0 0 300 260">
      <Defs>
        <LinearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={Colors.primary} stopOpacity="0.12" />
          <Stop offset="1" stopColor={Colors.accent} stopOpacity="0.08" />
        </LinearGradient>
        <LinearGradient id="circleGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={Colors.primary} stopOpacity="0.18" />
          <Stop offset="1" stopColor={Colors.accent} stopOpacity="0.1" />
        </LinearGradient>
        <LinearGradient id="shirtGrad1" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={Colors.primary} />
          <Stop offset="1" stopColor={Colors.primaryDark} />
        </LinearGradient>
        <LinearGradient id="shirtGrad2" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={Colors.accent} />
          <Stop offset="1" stopColor="#C2166E" />
        </LinearGradient>
      </Defs>

      {/* Background blobs */}
      <Ellipse cx="150" cy="200" rx="130" ry="40" fill="url(#bgGrad)" />
      <Circle cx="50" cy="60" r="35" fill="url(#circleGrad)" />
      <Circle cx="260" cy="80" r="25" fill="url(#circleGrad)" />

      {/* House outline */}
      <Path
        d="M100 110 L150 70 L200 110 L200 175 L100 175 Z"
        fill={Colors.surface}
        stroke={Colors.border}
        strokeWidth="2"
      />
      {/* Roof */}
      <Path
        d="M92 112 L150 65 L208 112"
        fill="none"
        stroke={Colors.primary}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Door */}
      <Rect x="135" y="145" width="30" height="30" rx="4" fill={Colors.primary} opacity="0.3" />
      {/* Window left */}
      <Rect x="108" y="125" width="22" height="18" rx="3" fill={Colors.primaryLight} opacity="0.4" />
      {/* Window right */}
      <Rect x="170" y="125" width="22" height="18" rx="3" fill={Colors.primaryLight} opacity="0.4" />

      {/* ── Person 1 — Domestic Helper (left) ── */}
      {/* Body */}
      <Rect x="68" y="135" width="38" height="48" rx="10" fill="url(#shirtGrad1)" />
      {/* Head */}
      <Circle cx="87" cy="118" r="18" fill="#FDDBB4" />
      {/* Hair */}
      <Path
        d="M70 115 Q72 98 87 96 Q102 98 104 115 Q100 108 87 107 Q74 108 70 115Z"
        fill="#4A2C0A"
      />
      {/* Face features */}
      <Circle cx="82" cy="118" r="2" fill="#333" />
      <Circle cx="92" cy="118" r="2" fill="#333" />
      <Path d="M83 124 Q87 127 91 124" stroke="#E07070" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Apron */}
      <Rect x="74" y="140" width="26" height="35" rx="6" fill={Colors.white} opacity="0.35" />
      {/* Broom / cleaning tool */}
      <Rect x="108" y="130" width="3" height="50" rx="1.5" fill="#8B5E3C" />
      <Ellipse cx="109.5" cy="178" rx="8" ry="4" fill={Colors.accent} opacity="0.7" />
      {/* Arm holding broom */}
      <Path d="M106 150 Q107 145 109 140" stroke="#FDDBB4" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* ── Person 2 — Homeowner (right) ── */}
      {/* Body */}
      <Rect x="194" y="135" width="38" height="48" rx="10" fill="url(#shirtGrad2)" />
      {/* Head */}
      <Circle cx="213" cy="118" r="18" fill="#FDDBB4" />
      {/* Hair */}
      <Path
        d="M196 112 Q200 96 213 95 Q226 96 230 112 Q225 105 213 104 Q201 105 196 112Z"
        fill="#2C1A00"
      />
      {/* Long hair strands */}
      <Path d="M196 112 Q194 130 196 140" stroke="#2C1A00" strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M230 112 Q232 130 230 140" stroke="#2C1A00" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Face features */}
      <Circle cx="208" cy="118" r="2" fill="#333" />
      <Circle cx="218" cy="118" r="2" fill="#333" />
      <Path d="M209 124 Q213 127 217 124" stroke="#E07070" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Clipboard / tablet */}
      <Rect x="172" y="145" width="20" height="26" rx="3" fill={Colors.white} />
      <Rect x="175" y="148" width="14" height="2" rx="1" fill={Colors.border} />
      <Rect x="175" y="153" width="10" height="2" rx="1" fill={Colors.border} />
      <Rect x="175" y="158" width="12" height="2" rx="1" fill={Colors.border} />
      {/* Arm holding clipboard */}
      <Path d="M194 150 Q188 148 182 148" stroke="#FDDBB4" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Handshake in center bottom */}
      <Path
        d="M120 190 Q150 178 180 190"
        stroke={Colors.primary}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="4,3"
        opacity="0.6"
      />

      {/* Sparkles */}
      <Path d="M48 40 L50 34 L52 40 L58 42 L52 44 L50 50 L48 44 L42 42Z" fill={Colors.accent} opacity="0.7" />
      <Path d="M238 50 L239.5 46 L241 50 L245 51.5 L241 53 L239.5 57 L238 53 L234 51.5Z" fill={Colors.primaryLight} opacity="0.8" />
      <Circle cx="270" cy="170" r="4" fill={Colors.accent} opacity="0.4" />
      <Circle cx="30" cy="160" r="3" fill={Colors.primary} opacity="0.4" />
      <Circle cx="260" cy="40" r="2.5" fill={Colors.accent} opacity="0.5" />
    </Svg>
  );
}