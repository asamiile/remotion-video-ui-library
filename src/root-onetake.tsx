import { Folder } from "remotion";
import { OnboardingConnectTemplate } from "./Motion/OneTake/Onboarding/OnboardingConnect/OnboardingConnectTemplate";
import { onboardingConnectSchema } from "./Motion/OneTake/Onboarding/OnboardingConnect/onboarding-connect.schema";
import {
  defaultOnboardingConnectProps,
  onboardingConnectDurationFrames,
} from "./Motion/OneTake/Onboarding/OnboardingConnect/onboarding-connect.schema";
import { OnboardingOperateTemplate } from "./Motion/OneTake/Onboarding/OnboardingOperate/OnboardingOperateTemplate";
import { onboardingOperateSchema } from "./Motion/OneTake/Onboarding/OnboardingOperate/onboarding-operate.schema";
import {
  defaultOnboardingOperateProps,
  onboardingOperateDurationFrames,
} from "./Motion/OneTake/Onboarding/OnboardingOperate/onboarding-operate.schema";
import { OnboardingTestTemplate } from "./Motion/OneTake/Onboarding/OnboardingTest/OnboardingTestTemplate";
import {
  defaultOnboardingTestProps,
  onboardingTestDurationFrames,
  onboardingTestSchema,
} from "./Motion/OneTake/Onboarding/OnboardingTest/onboarding-test.schema";
import { OneTakeLogoTemplate } from "./Logo/OneTake/OneTakeLogo/OneTakeLogoTemplate";
import { oneTakeLogoSchema } from "./Logo/OneTake/OneTakeLogo/onetake-logo.schema";
import { oneTakeLogoPatterns } from "./Logo/OneTake/OneTakeLogo/onetake-logo.schema";
import {
  renderComposition,
  renderPatternFamily,
} from "./helpers/composition-helpers";

export function OneTakeFolder() {
  return (
    <>
      <Folder name="Logo">
        <Folder name="OneTake">
          {renderPatternFamily({
            patterns: oneTakeLogoPatterns,
            idPrefix: "OneTake-Logo",
            Template: OneTakeLogoTemplate,
            schema: oneTakeLogoSchema,
            durationInFrames: 3600,
          })}
        </Folder>
      </Folder>

      <Folder name="Motion">
        <Folder name="OneTake">
          <Folder name="Onboarding">
            {renderComposition({
              id: "OneTake-OnboardingConnect",
              Template: OnboardingConnectTemplate,
              schema: onboardingConnectSchema,
              props: { ...defaultOnboardingConnectProps },
              durationInFrames: onboardingConnectDurationFrames,
            })}

            {renderComposition({
              id: "OneTake-OnboardingOperate",
              Template: OnboardingOperateTemplate,
              schema: onboardingOperateSchema,
              props: { ...defaultOnboardingOperateProps },
              durationInFrames: onboardingOperateDurationFrames,
            })}

            {renderComposition({
              id: "OneTake-OnboardingTest",
              Template: OnboardingTestTemplate,
              schema: onboardingTestSchema,
              props: { ...defaultOnboardingTestProps },
              durationInFrames: onboardingTestDurationFrames,
            })}
          </Folder>
        </Folder>
      </Folder>
    </>
  );
}
