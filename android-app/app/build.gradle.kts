plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}

android { namespace = "com.satyaskulta.mobile"; compileSdk = 36
    defaultConfig { applicationId = "com.satyaskulta.mobile"; minSdk = 23; targetSdk = 36; versionCode = 1; versionName = "1.0.0" }
    buildTypes { release { isMinifyEnabled = false; proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro") } }
}

kotlin { jvmToolchain(17) }
