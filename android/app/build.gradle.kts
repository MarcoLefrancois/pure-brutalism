plugins { id("com.android.application") }

// The number of the game, read where the players read it.
val version = Regex("""^## (\d+)\.(\d+)\.(\d+) · """, RegexOption.MULTILINE).find(rootProject.file("../CHANGELOG.md").readText())!!.destructured.toList()

/** The built game, copied beside the app. What `npm run deploy` adds to dist for the site stays out: the app is the same before and after a deploy. */
val game = tasks.register<Sync>("game") {
    val built = rootProject.file("../dist")
    doFirst { check(built.resolve("index.html").exists()) { "Run `npm run build` at the root of the repository first." } }
    from(built) { exclude("replays/**", "three-license.txt", "CHANGELOG.md", ".nojekyll") }
    from(rootProject.file("../node_modules/three/LICENSE")) { rename { "three-license.txt" } }
    into(layout.projectDirectory.dir("src/main/assets/game"))
}
tasks.named("preBuild") { dependsOn(game) }

android {
    namespace = "io.github.marcolefrancois.purebrutalism"
    compileSdk = 36
    defaultConfig {
        applicationId = "io.github.marcolefrancois.purebrutalism"
        manifestPlaceholders["label"] = "Pure Brutalism"
        minSdk = 29
        targetSdk = 36
        versionName = version.joinToString(".")
        versionCode = version.fold(0) { n, part -> n * 1000 + part.toInt() }
    }
    buildTypes {
        // Signed with the debug key of this computer: enough to install by hand, not for a store.
        // Another key means uninstalling first, and the seasons go with the app.
        release { signingConfig = signingConfigs.getByName("debug"); isMinifyEnabled = false }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}

dependencies { implementation("androidx.webkit:webkit:1.14.0") }
