function ActionSteps() {
  const actions = [
    {
      emoji: "♻️",
      title: "Explore Secondhand",
      description: "Shopping in vintage and thrift stores eliminates the production costs of new clothes completely."
    },
    {
      emoji: "🔍",
      title: "Support Transparency",
      description: "Look for brands that publish worker wages and environmental data to ensure that workers are being paid a fair wage."
    },
    {
      emoji: "🌱",
      title: "Choose Natural Fibers",
      description: "When buying new, prioritize organic material such as cotton over polyester, which emits hundreds of thousand of microplastics into our environment."
    }
  ];

  return (
    <div className="section-action py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Analysis Section */}
        <div className="mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-dark-charcoal mb-6">
            Understanding the Problem
          </h2>

          <div className="space-y-6 text-base text-gray-700 leading-relaxed">
            <p>
              As we can see, the fashion and clothing industry has a massive environmental cost behind the scenes that humans are typically unaware of. Initially, I was shocked to see the water output and microplastic output of a single piece of clothing, when I have a whole closet of clothes that I'm not very mindful of. In addition, the difference in minimum wage and living wage in developing countries shocked me, and made me realize how much we benefit from exploitation of workers. These effects can devastate environments, especially in places like India where there are water shortages.
            </p>

            <p>
              In addition, microplastics pollute the ecosystem and can have a devastating impact on aquatic life. These fibers enter the waterways and can be found in marine life, and this flows back to humans when we drink polluted water and eat fish and sea life contaminated with microplastics. Although the long-term effects are unknown, we are infecting our bodies with plastic which is not a positive long-term solution.
            </p>

            <p>
              Another troubling thing with clothing production is the human cost. Buying clothes from developing countries such as Vietnam and Bangladesh only supports the factory industry there, where minimum wage is well below the minimum living wage, putting workers in extreme poverty. These workers also work long hours in difficult conditions while struggling to support themselves financially, let alone a family, while the fashion industry generates billions in revenue per year by exploiting these workers.
            </p>

            <p>
              This problem can seem helpless, but understanding it is the first step in addressing this problem. We can buy less polyester clothes that emit microplastics, and we can also buy clothes from countries that pay and treat their workers fairly. In addition, we can be mindful of the clothes we buy, by not buying into the fast fashion industry, where constant production of new clothes is required to keep up. Rather, we can be mindful when buying clothes, and try to eliminate the catastrophic effects on humans and the environment.
            </p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="text-6xl mb-4">💡</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-charcoal mb-4">
            What Can We Do To Help?
          </h2>
          <p className="text-lg text-warm-gray max-w-2xl mx-auto">
            Small changes in how we shop and care for clothes make a big difference
          </p>
        </div>

        {/* Action cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {actions.map((action, index) => (
            <div
              key={action.title}
              className="card p-6 hover:shadow-xl transition-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              <div className="text-5xl mb-4">{action.emoji}</div>
              <h3 className="text-lg font-bold text-dark-charcoal mb-3">
                {action.title}
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                {action.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ActionSteps;