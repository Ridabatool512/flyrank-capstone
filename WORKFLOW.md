# AI Workflow Comparison

## Overview

For this exercise, I implemented the same React settings form using two different AI prompting approaches. The goal was to compare the quality of code generated from a vague prompt versus a detailed prompt with planning and verification.

## Round 1: Vague Prompt

The first version was created using a simple prompt: "Create a React settings form." The generated code produced a functional form with fields for name, email, theme selection, and a save button. However, it lacked validation, accessibility improvements, and user feedback. The Save button could be clicked even when the fields were empty, and there were no labels or error messages.

## Round 2: Detailed Prompt

The second version was generated using a structured prompt that included project context, clear requirements, accessibility expectations, constraints, and a verification step. The AI created a more complete solution with validation, visible labels, disabled submission until the form was valid, success feedback after submission, and cleaner component organization.

## Comparison

The detailed prompt produced code that required much less manual review. Although writing the prompt took more time, the overall development process was faster because fewer corrections were needed. The improved implementation was easier to understand and more user-friendly.

## AI Mistake Caught

One issue I noticed in the first implementation was that users could submit the form without entering valid information. During the review process, this was corrected by adding validation and disabling the Save button until the form became valid.

## Verification

After implementing the improved version, I ran `npm run lint` and `npm run build`. Both commands completed successfully, confirming that the project compiled correctly and met the required code quality checks.

## Conclusion

This exercise demonstrated that providing detailed instructions, constraints, and a verification workflow results in higher-quality AI-generated code. A structured prompting approach reduces review effort and produces more maintainable and accessible software.