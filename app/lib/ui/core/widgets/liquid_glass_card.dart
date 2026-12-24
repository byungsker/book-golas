import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'pressable_wrapper.dart';

class BLabCard extends StatelessWidget {
  final Widget child;
  final EdgeInsets? padding;
  final BorderRadius? borderRadius;
  final VoidCallback? onTap;
  final Color? backgroundColor;
  final Gradient? backgroundGradient;
  final Color? borderColor;
  final double? borderWidth;
  final List<BoxShadow>? boxShadow;

  const BLabCard({
    super.key,
    required this.child,
    this.padding,
    this.borderRadius,
    this.onTap,
    this.backgroundColor,
    this.backgroundGradient,
    this.borderColor,
    this.borderWidth,
    this.boxShadow,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    final glassColor = isDark
        ? Colors.white.withValues(alpha: 0.12)
        : Colors.black.withValues(alpha: 0.08);

    final borderColor = isDark
        ? Colors.white.withValues(alpha: 0.15)
        : Colors.black.withValues(alpha: 0.08);

    final cardContent = ClipRRect(
      borderRadius: borderRadius ?? BorderRadius.circular(16),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 25, sigmaY: 25),
        child: Container(
          padding: padding ?? const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: backgroundGradient == null
                ? backgroundColor ?? glassColor
                : null,
            gradient: backgroundGradient,
            borderRadius: borderRadius ?? BorderRadius.circular(16),
            boxShadow: boxShadow,
            border: Border.all(
              color: this.borderColor ?? borderColor,
              width: borderWidth ?? 0.5,
            ),
          ),
          child: child,
        ),
      ),
    );

    if (onTap != null) {
      return BLabPressableWrapper(
        onTap: () {
          HapticFeedback.selectionClick();
          onTap!();
        },
        child: cardContent,
      );
    }

    return cardContent;
  }
}
