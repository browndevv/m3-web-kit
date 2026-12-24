// Additional fixtures transcribed from AndroidX screenshot-test sources at the
// source revision recorded in NATIVE-ANDROID-AUDIT.md. Keep the test name and
// configuration explicit; historical checkbox flags intentionally differ.
export function addNativeFixtures(add) {
  for (const theme of ["light", "dark"]) {
    for (const legacy of [false, true]) {
      const prefix = `checkBox_${theme}Theme_checkBoxStyleM3FixEnabled-${!legacy}_`;
      const attributes = {
        checked: "checked", unchecked: "", indeterminate: "indeterminate",
        disabled_checked: "checked disabled", disabled_unchecked: "disabled",
        disabled_indeterminate: "indeterminate disabled", hover: "checked",
        focus: 'checked focus-indication="layer"', focus_insetFocusRings: "checked",
        pressed: "", customStroke_checked: "checked",
        customStroke_unchecked: 'style="--md-checkbox-outline-width:.5px;--m3-checkbox-mark-width:.5"',
        customStroke_indeterminate: "indeterminate",
      };
      for (const [state, attrs] of Object.entries(attributes)) {
        const rounded = state.startsWith("customStroke") && state !== "customStroke_unchecked"
          ? 'style="--m3-checkbox-mark-cap:round;--m3-checkbox-mark-join:round"' : "";
        add(prefix + state, `<m3-checkbox aria-label="Checkbox" ${legacy ? "legacy" : ""} ${attrs} ${rounded}></m3-checkbox>`, {
          theme, state: ({ hover:"hover", focus:"focus", focus_insetFocusRings:"focus", pressed:"pressed" })[state]
        });
      }
      for (const selected of [false, true]) {
        add(prefix + (selected ? "checked_animateToUnchecked" : "unchecked_animateToChecked"),
          `<m3-checkbox ${legacy ? "legacy" : ""} ${selected ? "checked" : ""}></m3-checkbox>`,
          { theme, frame:100, property:"checked", target:!selected });
      }
    }
    for (const [variant, prefix] of [["filled","button"],["elevated","elevatedButton"],["tonal","filledTonalButton"],["outlined","outlinedButton"],["text","textButton"]]) {
      for (const state of ["default","pressed"]) {
        // The dark pressed tonal test actually instantiates Button in Kotlin.
        const fixtureVariant = theme === "dark" && variant === "tonal" && state === "pressed" ? "filled" : variant;
        add(`${prefix}_withAnimatedShape_${state}_${theme}Theme`,
          `<m3-button variant="${fixtureVariant}">Button</m3-button>`, {theme, crop:"button", state:state === "pressed" ? "pressed" : undefined});
      }
    }
    for (const [variant, prefix] of [["filled","toggleButton"],["elevated","elevatedToggleButton"],["tonal","tonalToggleButton"],["tonal","filledTonalToggleButton"],["outlined","outlinedToggleButton"]]) {
      for (const checked of [false,true]) {
        add(`${prefix}_${checked ? "checked_" : ""}${theme}Theme`, `<m3-button variant="${variant}" toggle ${checked ? "selected" : ""}>Button</m3-button>`, {theme});
      }
      if (theme === "light") {
        add(`${prefix}_lightTheme_disabled`, `<m3-button variant="${variant}" toggle disabled>Button</m3-button>`, {theme});
        for (const checked of [false,true]) {
          add(`${prefix}_lightTheme_${checked ? "checkedToPressed" : "defaultToPressed"}`, `<m3-button variant="${variant}" toggle ${checked ? "selected" : ""}>Button</m3-button>`, {theme,state:"pressed"});
        }
      }
    }
    for (const disabled of [false,true]) {
      add(`button_withIcon_${disabled ? "disabled_" : ""}${theme}Theme`,
        `<md-filled-button ${disabled ? "disabled" : ""}><m3-icon name="favorite" filled slot="icon"></m3-icon>Like</md-filled-button>`, {theme,crop:"host"});
    }
    for (const checked of [false,true]) {
      add(`toggleButton_withIcon_${checked ? "checked_" : ""}${theme}Theme`, `<m3-button toggle ${checked ? "selected" : ""}><m3-icon name="favorite" slot="icon" filled></m3-icon>Like</m3-button>`, {theme});
    }
    for (const [variant, prefix] of [["standard","icon"],["filled","filledIcon"],["tonal","filledTonalIcon"],["outlined","outlinedIcon"]]) {
      for (const checked of [false,true]) {
        add(`${prefix}ToggleButton_${checked ? "checked_" : ""}${theme}Theme`,
          `<m3-icon-button variant="${variant}" toggle ${checked ? "selected" : ""} label="Favorite"><m3-icon name="favorite" ${checked ? "filled" : ""}></m3-icon></m3-icon-button>`, {theme});
      }
    }
    if (theme === "light") {
      for (const [state, interaction] of [["disabled",null],["pressed","pressed"],["hovered","hover"],["focused","focus"],["focused_insetFocusRings","focus"]]) {
        add(`iconButton_lightTheme_${state}`, `<m3-icon-button variant="standard" ${state === "disabled" ? "disabled" : ""} label="Favorite"><m3-icon name="favorite" filled></m3-icon></m3-icon-button>`, {theme,state:interaction});
      }
      add("filledIconToggleButton_lightTheme_disabled", '<m3-icon-button variant="filled" toggle disabled><m3-icon name="favorite"></m3-icon></m3-icon-button>',{theme});
      add("filledTonalIconButton_lightTheme_disabled", '<m3-icon-button variant="tonal" disabled><m3-icon name="favorite" filled></m3-icon></m3-icon-button>',{theme});
    }
    for (const [variant,prefix] of [["filled","splitButton"],["elevated","elevatedSplitButton"],["tonal","tonalSplitButton"],["outlined","outlinedSplitButton"]]) {
      for (const disabled of [false,true]) {
        add(`${prefix}_${disabled ? "disabled_" : ""}${theme}Theme`, `<m3-split-button variant="${variant}" ${disabled ? "disabled" : ""}><m3-icon name="edit" slot="icon" filled></m3-icon>My Button</m3-split-button>`,{theme});
      }
    }
    add(`splitButton_iconLeadingButton_${theme}Theme`, '<m3-split-button label=""><m3-icon name="edit" slot="icon" filled></m3-icon></m3-split-button>',{theme});
    add(`splitButton_textLeadingButton_${theme}Theme`, '<m3-split-button>My Button</m3-split-button>',{theme});
    for (const part of ["leading","trailing"]) {
      add(`splitButton_${part}Button_pressed_${theme}Theme`, '<m3-split-button><m3-icon name="edit" slot="icon" filled></m3-icon>My Button</m3-split-button>',{theme,state:"pressed",targetSelector:`.m3e-split-button__${part}`});
    }
    for (const [tag,prefix,label] of [["m3-assist-chip","assistChip","Assist chip"],["m3-suggestion-chip","suggestionChip","Suggestion Chip"]]) {
      for (const elevated of [false,true]) {
        for (const disabled of [false,true]) {
          add(`${prefix}_${elevated?"elevated":"flat"}_${disabled?"disabled_":""}${theme}Theme`,
            `<${tag} ${elevated?"elevated":""} ${disabled?"disabled":""} label="${label}"></${tag}>`, {theme,crop:"host"});
        }
      }
    }
    add(`datePicker_initialMonth_${theme}Theme`, '<m3e-date-picker displayed-month="2021-01-01" hide-mode-toggle></m3e-date-picker>',{theme});
    add(`datePicker_withModeToggle_${theme}Theme`, '<m3e-date-picker displayed-month="2021-01-01"></m3e-date-picker>',{theme});
    for (const [hour,cycle] of [[10,12],[22,24]]) {
      add(`timePicker_${cycle}h_${theme}Theme`, `<m3e-time-picker hour="${hour}" minute="23" hour-cycle="${cycle}" layout="vertical"></m3e-time-picker>`,{theme});
      add(`timePicker_${cycle}h_rtl_${theme}Theme`, `<m3e-time-picker dir="rtl" hour="${hour}" minute="23" hour-cycle="${cycle}" layout="vertical"></m3e-time-picker>`,{theme,dir:"rtl"});
    }
    for (const [name,progress] of [["start",0],["mid",0.5],["end",1]]) {
      add(`containedLoadingIndicator_determinate_${name}_progress_${theme}Theme`, `<m3-loading-indicator contained progress="${progress}"></m3-loading-indicator>`,{theme});
    }
    for (const variant of ["primary","secondary"]) {
      add(`tabs_${theme}Theme_${variant}_pressed`, `<md-tabs style="width:100%"><md-${variant}-tab active>TAB</md-${variant}-tab><md-${variant}-tab>TAB</md-${variant}-tab><md-${variant}-tab>TAB</md-${variant}-tab></md-tabs>`,{theme,state:"pressed",targetSelector:`md-${variant}-tab`});
    }
  }
  for (const variant of ["filled","elevated","outlined"]) {
    for (const state of ["pressed","focused","focused_insetFocusRings"]) {
      add(variant + "Card_" + state, `<m3-${variant}-card interactive ${state==="focused"?'focus-indication="layer"':""} style="width:180px;height:100px;display:grid;place-items:center;font:400 16px/24px var(--md-ref-typeface-plain)">${variant[0].toUpperCase()+variant.slice(1)} Card</m3-${variant}-card>`,{state:state==="pressed"?"pressed":"focus"});
    }
  }
  for (const [filename,value,extra,theme,dir] of [
    ["slider_origin",0,""],["slider_origin_disabled",0,"disabled"],["slider_end",100,""],
    ["slider_origin_rtl",0,"","light","rtl"],["slider_end_rtl",100,"","light","rtl"],
    ["slider_middle_dark_disabled",50,"disabled","dark"],
    ["slider_middle_steps",50,'ticks step="16.6666666667"'],
    ["slider_middle_steps_dark",50,'ticks step="16.6666666667"',"dark"],
    ["slider_middle_steps_disabled",50,'ticks step="16.6666666667" disabled'],
    ["sliderTest_first_steps",10,'ticks step="10"'],["sliderTest_last_steps",90,'ticks step="10"'],
    ["slider_withSteps_rtl",20,'ticks step="20"',"light","rtl"],
  ]) add(filename,`<m3-slider style="width:200px" value="${value}" ${extra}></m3-slider>`,{theme,dir});
  add("text_button_light_theme", '<md-text-button>Text Button</md-text-button>',{crop:"host"});
  add("text_button_disabled_light_theme", '<md-text-button disabled>Text Button</md-text-button>',{crop:"host"});
  add("switch_checked_rtl",'<m3-switch selected aria-label="Switch"></m3-switch>',{dir:"rtl"});
  add("switch_unchecked_rtl",'<m3-switch aria-label="Switch"></m3-switch>',{dir:"rtl"});

  // Static color scheme tests use 48dp rows and color roles, with body-medium
  // text at 16dp inset. Dynamic colors depend on the device wallpaper.
  const colorRows = {
    surfaceColors:["Surface","Surface Container","Surface Container High","Surface Container Highest","Surface Container Low","Surface Container Lowest","Surface Dim","Surface Bright","On Surface","Inverse Surface","Inverse On Surface"],
    primaryColors:["Primary","On Primary","Primary Container","On Primary Container","Inverse Primary"],
    secondaryColors:["Secondary","On Secondary","Secondary Container","On Secondary Container"],
    tertiaryColors:["Tertiary","On Tertiary","Tertiary Container","On Tertiary Container"],
    errorColors:["Error","On Error","Error Container","On Error Container"],
    miscColors:["Scrim","Outline","Outline Variant","Surface Variant","On Surface Variant","Background Variant","On Background Variant"],
    fixedColors:["Primary Fixed","Primary Fixed Dim","On Primary Fixed","On Primary Fixed Variant","Secondary Fixed","Secondary Fixed Dim","On Secondary Fixed","On Secondary Fixed Variant","Tertiary Fixed","Tertiary Fixed Dim","On Tertiary Fixed","On Tertiary Fixed Variant"]
  };
  for (const theme of ["light","dark"]) {
    for (const [group, labels] of Object.entries(colorRows)) {
      add(`colorScheme_${theme}_${group}`,
        `<div data-color-fixture style="width:100%">${labels.map(label=>`<div data-role="${label.toLowerCase().replace("background variant","background").replaceAll(" ","-")}" style="height:48px;display:flex;align-items:center;padding:0 16px;font:400 14px/20px var(--md-ref-typeface-plain)">${label}</div>`).join("")}</div>`,{theme,colorRows:true});
    }
  }
}
