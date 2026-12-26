package com.bpp.camexcalc;

import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final int TABLET_MIN_WIDTH_DP = 600;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        lockPhonesToPortrait(getResources().getConfiguration());
    }

    // Folding or unfolding a foldable arrives here instead of restarting.
    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        lockPhonesToPortrait(newConfig);
    }

    // Done in code because the manifest setting can't tell phones from tablets.
    private void lockPhonesToPortrait(Configuration config) {
        int wanted = config.smallestScreenWidthDp < TABLET_MIN_WIDTH_DP
                ? ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
                : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED;
        if (getRequestedOrientation() != wanted) setRequestedOrientation(wanted);
    }
}
