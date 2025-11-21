function SourcesFooter() {
  return (
    <footer className="py-12 px-4 bg-dark-charcoal text-cream">
      <div className="max-w-6xl mx-auto">
        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">The Cost of Your Closet</h3>
            <p className="text-sm text-cream/70 leading-relaxed">
              A website revealing the hidden environmental costs of your clothes.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <a
              href="https://docs.google.com/document/d/1FTZWDik3BAQmQCymM-zAJk7XshBQqPal8fv7jBGPoDc/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cream/70 hover:text-cream underline"
            >
              Works Cited
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SourcesFooter;