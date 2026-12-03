@php
    $cssPath = theme_path('public/css/theme.css');
    $cssVer = ($cssPath && file_exists($cssPath)) ? filemtime($cssPath) : time();

    $jsPath = theme_path('public/js/theme.js');
    $jsVer = ($jsPath && file_exists($jsPath)) ? filemtime($jsPath) : time();
@endphp

{{-- Self-Hosted Webfonts: Pretendard Variable (Dynamic Subset) + JetBrains Mono (Variable) + D2Coding --}}
<link rel="stylesheet" href="/theme/Lattisage/fonts/pretendard/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="/theme/Lattisage/fonts/jetbrains-mono/jetbrains-mono.css">
<link rel="stylesheet" href="/theme/Lattisage/fonts/d2coding/d2coding.css">

{{-- Theme Assets (Cache-busted automatically on file modification via filemtime) --}}
<link rel="stylesheet" href="/theme/Lattisage/css/theme.css?v={{ $cssVer }}">
<script src="/theme/Lattisage/js/theme.js?v={{ $jsVer }}" defer @if($cspNonce ?? false) nonce="{{ $cspNonce }}" @endif></script>
